/* Preserve v1 catalog object and order; only new matches/runs use v2. */
(function(root){
'use strict';
const v1=root.QuizQuestions[1],v2=root.QuizBankBuilder.finish();
if(v1.length!==3156||v2.length!==3730)throw Error('Quiz catalog version incomplete');
const entries=new Set(v2);
if(!v1.every(q=>entries.has(q)))throw Error('Version 1 question was changed');
root.QuizQuestions=Object.freeze({1:v1,2:v2});
})(globalThis);
