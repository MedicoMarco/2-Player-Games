/* Quiz Arena released catalog v1. The source packs and generated algorithms
   must remain immutable once online matches use this version. All expansions
   must receive a new version while retaining v1 for resumable matches. */
(function(root){
'use strict';
const bank=root.QuizBankBuilder.finish();
if(bank.length<3156)throw Error('Quiz catalog incomplete');
root.QuizQuestions=Object.freeze({1:bank});
})(globalThis);
