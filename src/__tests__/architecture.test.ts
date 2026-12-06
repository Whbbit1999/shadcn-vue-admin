import type { RouteRecordRaw } from 'vue-router'

import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import ts from 'typescript'
import { describe, expect, it } from 'vitest'
import { routes } from 'vue-router/auto-routes'

const SRC_DIR = resolve(import.meta.dirname, '..')

function collectRoutes(records: readonly RouteRecordRaw[]): RouteRecordRaw[] {
  const flat: RouteRecordRaw[] = []
  for (const record of records) {
    flat.push(record)
    if (record.children?.length) {
      flat.push(...collectRoutes(record.children))
    }
  }
  return flat
}

function getExportedSetupFunctions(filePath: string): string[] {
  const source = ts.createSourceFile(filePath, readFileSync(filePath, 'utf-8'), ts.ScriptTarget.Latest, true)
  const names: string[] = []
  for (const stmt of source.statements) {
    if (
      ts.isFunctionDeclaration(stmt)
      && stmt.name
      && stmt.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)
      && stmt.name.text.startsWith('setup')
    ) {
      names.push(stmt.name.text)
    }
  }
  return names
}

describe('architecture contracts', () => {
  it('imports and invokes every src/plugins/*/setup.ts initializer in setupPlugins (AST-verified)', () => {
    const pluginsDir = join(SRC_DIR, 'plugins')
    const indexPath = join(pluginsDir, 'index.ts')
    const indexSource = ts.createSourceFile(indexPath, readFileSync(indexPath, 'utf-8'), ts.ScriptTarget.Latest, true)

    // Map `./dir/setup` -> Map<exportedName, localIdentifier>
    const importedByModule = new Map<string, Map<string, string>>()
    let setupPluginsBody: ts.Block | undefined

    for (const stmt of indexSource.statements) {
      if (ts.isImportDeclaration(stmt) && ts.isStringLiteral(stmt.moduleSpecifier)) {
        const spec = stmt.moduleSpecifier.text
        const named = stmt.importClause?.namedBindings
        if (named && ts.isNamedImports(named)) {
          const map = importedByModule.get(spec) ?? new Map<string, string>()
          for (const el of named.elements) {
            const exportedName = (el.propertyName ?? el.name).text
            map.set(exportedName, el.name.text)
          }
          importedByModule.set(spec, map)
        }
      }
      else if (
        ts.isFunctionDeclaration(stmt)
        && stmt.name?.text === 'setupPlugins'
        && stmt.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)
      ) {
        setupPluginsBody = stmt.body
      }
    }

    expect(setupPluginsBody, 'src/plugins/index.ts must export setupPlugins').toBeDefined()

    // Collect ONLY direct top-level unconditional CallExpressions inside setupPlugins
    // (ignores comments, dead references, and conditional branches like `if (...) setupXxx()`).
    const calledIdentifiers = new Set<string>()
    for (const stmt of setupPluginsBody!.statements) {
      if (
        ts.isExpressionStatement(stmt)
        && ts.isCallExpression(stmt.expression)
        && ts.isIdentifier(stmt.expression.expression)
      ) {
        calledIdentifiers.add(stmt.expression.expression.text)
      }
    }

    const pluginDirs = readdirSync(pluginsDir, { withFileTypes: true })
      .filter(entry => entry.isDirectory() && existsSync(join(pluginsDir, entry.name, 'setup.ts')))
      .map(entry => entry.name)
    expect(pluginDirs.length, 'Expected at least one src/plugins/*/setup.ts module').toBeGreaterThan(0)

    const issues: string[] = []
    for (const dir of pluginDirs) {
      const setupFile = join(pluginsDir, dir, 'setup.ts')
      const exportedFns = getExportedSetupFunctions(setupFile)
      expect(exportedFns.length, `${dir}/setup.ts must export at least one setup* function`).toBeGreaterThan(0)

      const moduleImports = importedByModule.get(`./${dir}/setup`)
      for (const fnName of exportedFns) {
        const localName = moduleImports?.get(fnName)
        if (!localName) {
          issues.push(`${dir}: ${fnName} is not imported from './${dir}/setup'`)
        }
        else if (!calledIdentifiers.has(localName)) {
          issues.push(`${dir}: ${localName}() is imported but not called inside setupPlugins`)
        }
      }
    }

    expect(issues, 'All plugin setup functions must be imported and called in setupPlugins').toEqual([])
  })

  it('uses only valid layout names or boolean false in parsed Vue Router meta.layout', () => {
    const layoutsDir = join(SRC_DIR, 'layouts')
    const validLayouts = new Set(
      readdirSync(layoutsDir)
        .filter(file => file.endsWith('.vue'))
        .map(file => file.replace(/\.vue$/, '')),
    )

    const allRoutes = collectRoutes(routes)
    expect(allRoutes.length).toBeGreaterThan(0)

    const invalid: Array<{ path: string, layout: unknown }> = []
    for (const route of allRoutes) {
      const layout = route.meta?.layout
      if (layout === undefined || layout === false)
        continue
      if (typeof layout !== 'string' || !validLayouts.has(layout)) {
        invalid.push({ path: route.path, layout })
      }
    }

    expect(invalid, `meta.layout must be boolean false or one of: ${[...validLayouts].join(', ')}`).toEqual([])
  })
})
