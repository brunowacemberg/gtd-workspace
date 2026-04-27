/**
 * © 2017 Liferay, Inc. <https://liferay.com>
 *
 * SPDX-License-Identifier: MIT
 */

'use strict';

if (typeof globalThis === 'undefined') {
    global.globalThis = global;
}

const gulp = require('gulp');
const cleanCSS = require('gulp-clean-css');
const concat = require('gulp-concat');
const minify = require('gulp-minify');
const uglify = require('gulp-uglify');
const liferayThemeTasks = require('liferay-theme-tasks');

function minifyBuildJS() {
    return gulp.src(['build/**/*.js', '!build/**/*.min.js'], {
        allowEmpty: true,
        base: 'build'
    })
    .pipe(uglify())
    .pipe(gulp.dest('build'));
}

function minifyBuildCSS() {
    return gulp.src(['build/**/*.css', '!build/**/*.min.css'], {
        allowEmpty: true,
        base: 'build'
    })
    .pipe(cleanCSS({
        level: 2
    }))
    .pipe(gulp.dest('build'));
}

function buildSrcBundle() {
    return gulp.src('src/js/*.js')
        .pipe(concat('bundle.js'))
        .pipe(minify({
            ext: {
                min: '.js'
            },
            noSource: true
        }))
        .pipe(gulp.dest('src/js/dist'));
}

gulp.task('minify:build:js', minifyBuildJS);
gulp.task('minify:build:css', minifyBuildCSS);
gulp.task('minify:build:assets', gulp.series('minify:build:js', 'minify:build:css'));
gulp.task('build:src:bundle', buildSrcBundle);

liferayThemeTasks.registerTasks({
    gulp,
    hookFn: function (gulp) {
        gulp.hook('before:build:src', function (done) {
            return gulp.series('build:src:bundle')(done);
        });

        gulp.hook('before:build:war', function (done) {
            return gulp.series('minify:build:assets')(done);
        });
    }
});
