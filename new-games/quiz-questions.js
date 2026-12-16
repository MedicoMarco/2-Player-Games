/* Immutable versioned question catalog. No real questions in the initial build.
   Format: {id:'unique-id',theme:'technology',text:'...',options:['','','',''],correct:0}
   Populate and freeze v1 before enabling quizBankVersions/v1 in Firebase.
   Never change a published bank version while matches are active. */
globalThis.QuizQuestions=Object.freeze({1:Object.freeze([])});
