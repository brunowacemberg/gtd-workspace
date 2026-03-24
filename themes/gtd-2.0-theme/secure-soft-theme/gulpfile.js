/**
 * © 2017 Liferay, Inc. <https://liferay.com>
 *
 * SPDX-License-Identifier: MIT
 */

'use strict';

const gulp = require('gulp');
const concat = require('gulp-concat');
const minify = require('gulp-minify');
const liferayThemeTasks = require('liferay-theme-tasks');
liferayThemeTasks.registerTasks({
    gulp,
    hookFn: function (gulp) {
        gulp.hook('before:build:src', function (done) {
            return gulp.src('src/js/*.js')
                .pipe(concat('bundle.js'))
                .pipe(minify({
                    ext: {
                        min: '.js'
                    },
                noSource: true
            }))
            .pipe(gulp.dest('src/js/dist'))
            .on('end', done);
        })
    }
});
