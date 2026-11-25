'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	tests: [ 'tests/qunit/**' ]
};

module.exports = defineConfig( [
	globalIgnores( [
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		rules: {
			'no-prototype-builtins': 'off',
			'no-jquery/no-global-selector': 'off',
			'mediawiki/msg-doc': 'off',
			'compat/compat': 'warn'
		}
	},

	// QUnit tests
	{
		files: rootDirs.tests,
		extends: [ wikimedia( 'mediawiki/qunit' ) ]
	}
] );
