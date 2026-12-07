export default {
	extends: ['@commitlint/config-conventional'],
	rules: {
		// ブログ記事の追加・更新用に `post` を追加する
		'type-enum': [
			2,
			'always',
			[
				'post',
				'feat',
				'fix',
				'docs',
				'style',
				'refactor',
				'perf',
				'test',
				'build',
				'ci',
				'chore',
				'revert',
			],
		],
		// 説明文は日本語で書くため、大文字小文字のチェックは無効にする
		'subject-case': [0],
		// 本文・フッターは日本語を含むため、行の長さ制限を緩める
		'body-max-line-length': [0],
		'footer-max-line-length': [0],
	},
};
