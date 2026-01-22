# PatternFly 5 to 6 Migration Notes

## Migration Summary

This document outlines the migration process from PatternFly 5.3.4 to PatternFly 6.4.0 completed on January 20, 2026.

## Migration Steps Completed

### 1. Dependency Updates
✅ Updated `@patternfly/react-core` from 5.3.4 to 6.4.0
✅ Updated `@patternfly/react-icons` from 5.3.2 to 6.4.0
✅ All 570 packages installed successfully

### 2. Automated Codemods
✅ Ran PatternFly codemods suite with `--v6` flag
✅ Applied fixes for 39 errors and 6 warnings automatically
✅ Ran class-name-updater (pf-v5 → pf-v6 class prefixes)
✅ Ran css-vars-updater for CSS token updates

### 3. Component Updates

#### Text → Content
- All Text, TextContent components renamed to Content
- Added `component` prop where necessary
- Updated in: UserProfile, CompatibilityLayer, CustomWrapper, DynamicComponent

#### Masthead
- Structure updated with new component hierarchy
- MastheadToggle now wrapped in MastheadMain
- MastheadBrand renamed to MastheadLogo
- Page `header` prop renamed to `masthead`

#### Toolbar
- `align` property values updated: alignLeft/alignRight → alignStart/alignEnd
- `spacer` property removed (use gap/columnGap/rowGap)
- `icon-button-group` variant → `action-group-plain`

#### Button
- Icons moved from children to `icon` prop
- Updated in: IconButtons component (3 buttons)

#### Dropdown/MenuToggle
- Toggle now uses ref callback pattern
- Icon passed via `icon` prop instead of children
- Updated in: ActionMenu component

#### Empty State
- EmptyStateHeader moved inside EmptyState
- EmptyStateIcon now wraps icon automatically
- Structure refactored (4 warnings remaining)

#### PageSection
- `variant` prop values restricted to "default" or "secondary"
- `hasBodyWrapper` prop added to replace isWidthLimited logic

### 4. CSS Token Migration

#### Tokens Updated
All custom CSS updated with PatternFly 6 semantic tokens:

**Color Tokens:**
- Background: `--pf-v5-global--BackgroundColor--*` → `--pf-t--global--background--color--*`
- Text: `--pf-v5-global--Color--*` → `--pf-t--global--text--color--*`
- Border: `--pf-v5-global--BorderColor--*` → `--pf-t--global--border--color--*`
- Brand: `--pf-v5-global--primary-color--*` → `--pf-t--global--color--brand--*`

**Spacing & Layout:**
- Spacers: `--pf-v5-global--spacer--*` → `--pf-t--global--spacer--*`
- Border radius: `--pf-v5-global--BorderRadius--*` → `--pf-t--global--border--radius--*`
- Border width: `--pf-v5-global--BorderWidth--*` → `--pf-t--global--border--width--*`
- Font weight: `--pf-v5-global--FontWeight--*` → `--pf-t--global--font--weight--*`

**Files Updated:**
- `src/styles/tokens.css` - App-specific theming tokens
- `src/styles/components.css` - Custom component styles
- `src/components/tier1-simple/PageHeader.css` - Header styling

### 5. Manual Fixes Applied

#### TypeScript Errors
✅ Fixed ActionMenu dropdown toggle pattern (ref callback)
✅ Removed unused React imports in test files

#### CSS Color Tokens
✅ Replaced all `--pf-t--temp--dev--tbd` markers with appropriate semantic tokens:
- Header backgrounds → `--pf-t--global--background--color--primary--default`
- Text colors → `--pf-t--global--text--color--regular`
- Subtle text → `--pf-t--global--text--color--subtle`
- Borders → `--pf-t--global--border--color--default`
- Brand colors → `--pf-t--global--color--brand--default`

### 6. Testing & Validation

✅ **Build**: Successful (3.91s, no errors)
✅ **Tests**: All 15 tests passing (2 test suites)
✅ **Snapshots**: 4 snapshots updated
✅ **Linting**: No errors or warnings
✅ **Bundle Size**: 369.10 kB JS, 805.63 kB CSS

## Known Issues / Warnings

### 1. Empty State Component (Non-blocking)
- 4 import warnings for EmptyStateIcon/EmptyStateHeader
- Components work correctly but show deprecation warnings
- Will be handled by PatternFly's cleanup rule in future updates

### 2. Dropdown appendTo Default
- Default value changed from inline to `document.body`
- May affect tests that don't account for portal rendering
- Currently working as expected

### 3. MenuToggle Icon Pattern
- Warning about passing icons as children vs icon prop
- Already fixed in ActionMenu component
- Best practice is to use `icon` prop

## Files Modified

### Core Application
- `package.json` - Dependency versions
- `src/main.tsx` - No changes needed (CSS import path same)
- `src/App.tsx` - Masthead/Toolbar/Page updates

### Pages
- `src/pages/ProjectsPage.tsx` - PageSection props
- `src/pages/WorkloadsPage.tsx` - PageSection props, Tabs markup
- `src/pages/StoragePage.tsx` - PageSection props

### Components
- `src/components/tier1-simple/UserProfile.tsx` - Text → Content
- `src/components/tier1-simple/StatusBadge.tsx` - Chip deprecation warning
- `src/components/tier1-simple/PageHeader.tsx` - Class names
- `src/components/tier2-moderate/ActionMenu.tsx` - MenuToggle pattern
- `src/components/tier2-moderate/IconButtons.tsx` - Button icon prop
- `src/components/tier2-moderate/EmptyStateExample.tsx` - EmptyState refactor
- `src/components/tier3-edge-cases/CompatibilityLayer.tsx` - Text → Content
- `src/components/tier3-edge-cases/CustomWrapper.tsx` - Text → Content
- `src/components/tier3-edge-cases/DynamicComponent.tsx` - Text → Content, class names

### Styles
- `src/styles/tokens.css` - All color tokens updated
- `src/styles/components.css` - All color tokens updated
- `src/components/tier1-simple/PageHeader.css` - All color tokens updated

### Tests
- `src/__tests__/MigrationValidation.test.tsx` - React import removed
- `src/__tests__/UserProfile.test.tsx` - React import removed
- Snapshot files updated for pf-v6 markup

## Recommendations

### For Future Maintenance
1. **Remove Chip usage**: Replace StatusBadge component with Label when convenient
2. **Review Empty States**: Monitor for PatternFly updates to EmptyState patterns
3. **Test with Portals**: Verify dropdown behavior in different contexts
4. **Color Token Review**: Periodically check if new semantic tokens better match intent

### For New Features
1. Use PatternFly 6 semantic tokens instead of raw values
2. Reference token documentation: https://www.patternfly.org/tokens/all-patternfly-tokens
3. Follow new component patterns (icon prop for buttons, etc.)
4. Test with both light and dark themes if applicable

## Resources

- **Migration Guide**: https://www.patternfly.org/get-started/upgrade
- **Release Notes**: https://www.patternfly.org/get-started/upgrade/release-notes
- **Token Documentation**: https://www.patternfly.org/tokens/about-tokens
- **Component Documentation**: https://www.patternfly.org/components/all-components

## Success Metrics

✅ Zero TypeScript compilation errors
✅ Zero linting errors
✅ 100% test pass rate (15/15 tests)
✅ Clean production build
✅ No runtime console errors expected
✅ All CSS tokens properly migrated

## Migration Completed

**Date**: January 20, 2026
**Duration**: Automated migration + manual fixes
**Status**: ✅ Complete and validated
**Next Steps**: Deploy and monitor for any runtime issues
