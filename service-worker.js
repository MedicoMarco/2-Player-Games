// BEGIN GENERATED APP ASSETS (scripts/sync-app-assets.mjs)
const CACHE_NAME = "play2gether-pwa-auto-da35a658d4a6e6347b7c";
const APP_ROOT = new URL("./", self.registration.scope).href;
const APP_ASSETS = new Set(["app/core.js?rev=f5430d8c042f","app/dashboard-boot.js","app/dashboard.css","app/dashboard.js","app/factory-preview.js","app/lazy-games.js?rev=32b2f24c9d0b","app/legal.js","app/online.js?rev=979775b9a428","app/recent-playtime.js","app/save-conflicts.css","app/save-conflicts.js?rev=5414f27eb86d","app/site-1.css","app/site-2.css","app/site-3.css","app/storage-boot.js?rev=cf2ea3f22064","app/storage.js?rev=1450a9dd3d36","card-chip-picker.js","chat-moderation.css","chat-moderation.js","direct-chat.css?v=2","direct-chat.js?v=3","factory-empire/runtime.js?v=7","factory-empire/yard.js?v=1","friend-ranks.css?v=1","friend-ranks.js?v=4","game-chat.css","game-chat.js?v=2","game-saves.js?rev=fe8f84a6ff8e","group-chat.js?v=2","new-games/drawing.js?v=1","new-games/garage-republic-model.js?v=17","notifications.js?rev=999e5c4e3aef","updates.js"].map(name => new URL(name, APP_ROOT).href));
const LAZY_ASSETS = new Set(["app/games/bball.js","app/games/blocks.js","app/games/chess.js","app/games/clash.js","app/games/curling.js","app/games/elf.js","app/games/hockey.js","app/games/ice.js","app/games/kicker.js","app/games/kristall.js","app/games/ludo.js?rev=1af467147b1a","app/games/ludorules.js?rev=240bfc745de3","app/games/maumau.js","app/games/memory.js","app/games/micro.js","app/games/mini.js","app/games/pong.js","app/games/pool.js","app/games/racing.js","app/games/react.js","app/games/snakes.js","app/games/solitaire.js","app/games/spinner.js","app/games/spot.js","app/games/sudoku.js","app/games/sumo.js","app/games/target.js","app/games/tdefense.js?rev=e62dfa146abb","app/games/tennis.js","app/games/ttt.js","app/games/tug.js","app/games/volley.js","blackjack-online.js","blackjack-table.js?v=2","blackjack.js?v=2","factory-empire/audio.js","factory-empire/campaign.js?v=2","factory-empire/catalog.js?v=17","factory-empire/drawing.js?v=9","factory-empire/equipment.js?v=4","factory-empire/game.js?rev=14488c53a9ca","factory-empire/grid.js?v=4","factory-empire/layout.js?v=18","factory-empire/story-art.js?v=1","factory-empire/story.js?v=2","factory-empire/telemetry.js","factory-empire/terrain.js?v=13","factory-empire/transport.js?v=12","factory-empire/world.js?v=7","nereid/game.css?v=7","nereid/game.js?v=9","new-games/atlas-coop.css?v=2","new-games/atlas-coop.js?v=2","new-games/atlas-expedition.js?v=1","new-games/drift-art.js?v=4","new-games/drift-duel.js?v=5","new-games/drift-journey.js?v=2","new-games/drift-physics.js?v=8","new-games/drift-race-model.js?v=3","new-games/drift-race-view.js?v=3","new-games/drift-race.css?v=2","new-games/drift-race.js?rev=96db8d7a96b7","new-games/drift-route.js?v=2","new-games/garage-republic-art.js?v=15","new-games/garage-republic-car-render.js?v=15","new-games/garage-republic-detail.js?v=15","new-games/garage-republic-race.js?v=18","new-games/garage-republic-road.js?v=19","new-games/garage-republic-scenery.js?v=15","new-games/garage-republic-showroom.js?v=16","new-games/garage-republic-work.js?v=15","new-games/garage-republic.css?v=15","new-games/garage-republic.js?v=24","new-games/naval-art.js?v=1","new-games/parking-art.js?v=5","new-games/precision-parking.js?v=7","new-games/puzzle-atlas-world.js?v=1","new-games/puzzle-atlas.css?v=1","new-games/puzzle-atlas.js?v=1","new-games/quiz-bank-builder.js?rev=56b9b75d261e","new-games/quiz-bank-culture.js?v=1","new-games/quiz-bank-everyday.js?v=1","new-games/quiz-bank-expansion-v3.js?v=1","new-games/quiz-bank-expansion-v4.js?v=1","new-games/quiz-bank-expansion-v5.js?v=1","new-games/quiz-bank-expansion-v6.js?v=1","new-games/quiz-bank-knowledge.js?v=1","new-games/quiz-bank-life.js?v=1","new-games/quiz-bank-logic.js?v=1","new-games/quiz-bank-math.js?v=1","new-games/quiz-bank-stem.js?v=1","new-games/quiz-bank-variety-1.js?v=1","new-games/quiz-bank-variety-2.js?v=1","new-games/quiz-bank-variety-3.js?v=1","new-games/quiz-bank-variety-4.js?v=1","new-games/quiz-bank-variety-flags.js?v=1","new-games/quiz-bank-world.js?v=1","new-games/quiz-flag-render.js?rev=ef3af359dc6a","new-games/quiz-flags-01.js?v=1","new-games/quiz-flags-02.js?v=1","new-games/quiz-flags-03.js?v=1","new-games/quiz-flags-04.js?v=1","new-games/quiz-flags-05.js?v=1","new-games/quiz-flags-06.js?v=1","new-games/quiz-flags-07.js?v=1","new-games/quiz-flags-08.js?v=1","new-games/quiz-flags-09.js?v=1","new-games/quiz-flags-10.js?v=1","new-games/quiz-flags-11.js?v=1","new-games/quiz-flags-12.js?v=1","new-games/quiz-flags-13.js?rev=f44b022a6343","new-games/quiz-flags-14.js?rev=dbed702d6423","new-games/quiz-flags-15.js?rev=c7df48e97c0e","new-games/quiz-flags-16.js?rev=2629a2e21829","new-games/quiz-flags-17.js?rev=a389b2b479a8","new-games/quiz-model.js?v=7","new-games/quiz-questions-v2.js?rev=78f9edb5cb25","new-games/quiz-questions.js?v=2","new-games/quiz-specials.js?rev=feae0efca4ca","new-games/quiz-world-flags.js?rev=f7d36af6aef8","new-games/quiz.css?rev=544a3df44289","new-games/quiz.js?rev=1104f7a5b68f","new-games/schiffe-versenken.js?v=4","new-games/traffic-control.js?v=2","new-games/traffic-network.js?v=1","new-games/vier-gewinnt.js?v=1","poker-table.js?v=4","poker.css?v=2","poker.js?v=2","pulse-circuit/architecture.js?v=1","pulse-circuit/authored-campaign.js?v=12","pulse-circuit/campaign.js?v=8","pulse-circuit/game.js?rev=f0baccccee9d","pulse-circuit/level-layouts.js?v=2","pulse-circuit/verified-layouts.js?v=6","super-bowling/game.js?v=4"].map(name => new URL(name, APP_ROOT).href));
const ASSET_REVISIONS = {"index.html":"da35a658d4a6e6347b7c140ca67fa36942b820c6","app/core.js?rev=f5430d8c042f":"f5430d8c042f1a7bab4634f8314f5ccb1656afac","app/dashboard-boot.js":"7ddea41d07bd63dfe9703261339dbdea28ca80dd","app/dashboard.css":"93e036b689a2b38e964014d824e6dcd2098e6b4d","app/dashboard.js":"01eeb318a5a155a0e79c4932ca7edced857e45b8","app/factory-preview.js":"39f669a6ae097eebfb221975d4aa74b098fa3e1e","app/games/bball.js":"1db98424fef102e0f019b0d63ac363696b612091","app/games/blocks.js":"e81da81b6683a99496182dbe56018284f078b3a9","app/games/chess.js":"66e278be28d3a702c31bb4096ff796d5db44e315","app/games/clash.js":"0a02fd3e4937e8e51ce2c8f8364f142b33e094e3","app/games/curling.js":"7e870e9f6523c4fd393b1302c2dfc3cd4aea9931","app/games/elf.js":"786af097744126b8d7dac130f525d2edecc6610f","app/games/hockey.js":"914c0014c11c22d0b0ebc78d7e08c28ee18e98b6","app/games/ice.js":"ecc746445c6be10bcf976f331b0c73e359490147","app/games/kicker.js":"a5bc99e2155573290349257b08827598fadfb88e","app/games/kristall.js":"05d5e5c1ff7c05e4b19ca34c75836b8150c17080","app/games/ludo.js?rev=1af467147b1a":"1af467147b1a52ead30bd4bd61f35df2c16c276d","app/games/ludorules.js?rev=240bfc745de3":"240bfc745de33d66d345f5f01656fafedc0b88fb","app/games/maumau.js":"563bd8b367c71368398483beb4add360b483263b","app/games/memory.js":"84ecdebb62386bf281aef11fcdc737fc4905840e","app/games/micro.js":"f455a9256f9dac02fcaefec95ac419e391b44435","app/games/mini.js":"67859b1ea42119186469cb43e25e8f918cecb7dc","app/games/pong.js":"c588b06ffee485b8d5ed275be20da7aeab5954ef","app/games/pool.js":"b735a5df03770bcc3e2a35bfc6dad9f375c8b391","app/games/racing.js":"5bdc7ce6173e7d03bd1059d5b526f9d4d5a4e443","app/games/react.js":"79d95011729f57f9d8e9abd74be96f9c806e4ecc","app/games/snakes.js":"351cde77cc51da1796ffe8e978a3785eb239dd0a","app/games/solitaire.js":"b7a0a654ac1f6a04f7c54a466e900cc8598cb5ab","app/games/spinner.js":"b7fb497b681b2f30a766694f8fffd6bf0a553c23","app/games/spot.js":"bf6d112deedec02128035bfdcf020e36fdf9e068","app/games/sudoku.js":"b53609af62fe9f45587d84670a8aba7a6fe7a5ea","app/games/sumo.js":"c33b17136ef3afb2b7cd9ed148159601abe07c49","app/games/target.js":"6e104463f629488a02d488d7fab27ce42ae4c2ee","app/games/tdefense.js?rev=e62dfa146abb":"e62dfa146abba8baba81f524c99807df1e4384c9","app/games/tennis.js":"96877e641e9441a7751dd7af337ad46745a109bd","app/games/ttt.js":"495b58c12c4a809dbb9deea17f5d7b312e5e1627","app/games/tug.js":"c7417b22efc3207066e39cc921d1bfc09b51e10f","app/games/volley.js":"3537d28dbd508ec3924d39cbff333127675d0e1e","app/lazy-games.js?rev=32b2f24c9d0b":"32b2f24c9d0b982f347075300a33c4cd8d50f9f0","app/legal.js":"b4369b5d5dd863ca70f756ba75d8df9ae7e08dd2","app/online.js?rev=979775b9a428":"979775b9a4288f5ce3d6570b6f7e72cdb96bd1b0","app/recent-playtime.js":"a9d4e185508c792cc10137c1c5be5f7e5bb43ed0","app/save-conflicts.css":"efd772c4005238829ab347abf1f07ed4eacd5361","app/save-conflicts.js?rev=5414f27eb86d":"5414f27eb86d014b65702e44d5e32411643e8668","app/site-1.css":"25ab06033b7589bbf86857cccbc229d9a6ff6acb","app/site-2.css":"3f05789700c9694addddd275bfb13ec0412f931f","app/site-3.css":"2f3487fb164d39f2244b9fa61e38fb83c7813e60","app/storage-boot.js?rev=cf2ea3f22064":"cf2ea3f220645f5bfaeb2e4bc8ebc79e7562df01","app/storage.js?rev=1450a9dd3d36":"1450a9dd3d361c4674737ebe8dd3fad851360736","blackjack-online.js":"d7cca4bdb205cf463416d1d5e61797731e4959be","blackjack-table.js?v=2":"59e7a78e17fa651dc29ceb73cf96cde00ed422fc","blackjack.js?v=2":"d3d2742fcb9094394dce83c82ae10531fc1dfef2","card-chip-picker.js":"d855a15294437fcb96b615c081ec6f5a69032d88","chat-moderation.css":"ef317ce52a1e1230cc4040bdff58f3f8bcd80be3","chat-moderation.js":"247c5188a059adc32b9c2dc5a008b83187af2d09","direct-chat.css?v=2":"ce886814b29aa3a5597623a1dbe9ae1a015b3ced","direct-chat.js?v=3":"1b8a23ff14f2f2ff0b0f9ad08ea74a24f366819e","factory-empire/audio.js":"f3675588df74928aa37c98f62f1b5cd0fc22999d","factory-empire/campaign.js?v=2":"b53f81bab14d6beb57a061f2fafa651c2444c676","factory-empire/catalog.js?v=17":"d8e91b34d7d0d67b9d9b9beaa11755c3447bad0c","factory-empire/drawing.js?v=9":"894ceb3f52c48db80b5e14888cb9a35765284ade","factory-empire/equipment.js?v=4":"41a4c6cabe076d0f2c12a7f910ed6c099c395653","factory-empire/game.js?rev=14488c53a9ca":"14488c53a9ca50437d0c39cbf87eab54385d99c7","factory-empire/grid.js?v=4":"e7a7e7a1d9b976f4d9a869d0a389aa4a62646655","factory-empire/layout.js?v=18":"da7bb1e01690183ba15c7b0cc8010c7c0b1b7f26","factory-empire/runtime.js?v=7":"abf4ee356e7099378895bcbdc1fd21bd3e1f8fe3","factory-empire/story-art.js?v=1":"5a803d08b1729efd960bd23f9ec1bd5a5e2a20e2","factory-empire/story.js?v=2":"c7f50464e33b256090a23affcbe19eca6a585a23","factory-empire/telemetry.js":"cb356267d82871f9805c21028bb4072a040ba163","factory-empire/terrain.js?v=13":"fc16b590696edd83e4755cbb21801642e4bf424b","factory-empire/transport.js?v=12":"dc32570ed5120bcef5543a12362385c2a5ab20fc","factory-empire/world.js?v=7":"4784d24ce9af30f0dbeae2b183aea43f86917177","factory-empire/yard.js?v=1":"05346fa5c6737dd02fa19e9c769cbb2721e63c82","friend-ranks.css?v=1":"456419d422ddc490b9893025c3c9a6ea32b4ac63","friend-ranks.js?v=4":"b2f182ab86522cf55a91dfcbf63c42b9daccaf7b","game-chat.css":"c3d2718059832ddb56e9e4cfff9d73513c244266","game-chat.js?v=2":"eccc810e8eca277855fc6da5e1116b3a2b2ba845","game-saves.js?rev=fe8f84a6ff8e":"fe8f84a6ff8e42aff4d0192d8170759c544853d4","group-chat.js?v=2":"9c3e8d9c9777a0ae782de13ac0ec878d2933940d","nereid/game.css?v=7":"b21f1de78baf9f66010fc363297d513723185009","nereid/game.js?v=9":"b55897b798a004369f02cf274b05fd70db70faea","new-games/atlas-coop.css?v=2":"9370e0cd853b005da5ae3a8e8f8e8470103bc1e9","new-games/atlas-coop.js?v=2":"45546685d4625787898acc991e70f92be1e3625b","new-games/atlas-expedition.js?v=1":"ed07159581f4ea4e34e3a1e44da6dbaccd2abb1e","new-games/drawing.js?v=1":"a4fe8f49f570a76ffaca4f64aa686ca81f51fc1c","new-games/drift-art.js?v=4":"c31e17e8950ae6db928797d35dd942a6c1c4c7cf","new-games/drift-duel.js?v=5":"4bfad56414b7ece94564fca5cd97cadec33e0dc8","new-games/drift-journey.js?v=2":"9a78115a1a93d075d88700d39d4ea0a06e2f6897","new-games/drift-physics.js?v=8":"e647551ec1c57cb90825766e89107f6491b87e74","new-games/drift-race-model.js?v=3":"6d947a9ea4f4102a307cfebfc43aeba626302da4","new-games/drift-race-view.js?v=3":"3a7791744d5009e663afa6d26e9b1d36b7a4057a","new-games/drift-race.css?v=2":"76ca11ec463ce0ba62393a5bd9534ffff594d492","new-games/drift-race.js?rev=96db8d7a96b7":"96db8d7a96b7e503f17bfbb13606e22126f5da6c","new-games/drift-route.js?v=2":"6ccbed365ffff858ffc53a1ef605746ca62c704d","new-games/garage-republic-art.js?v=15":"e714509c4f25aa6ec5dfc4389a81e80a30e21b40","new-games/garage-republic-car-render.js?v=15":"18ee771216dfe5c278863520cdf6df8575b10c41","new-games/garage-republic-detail.js?v=15":"fbf885dadf943a6914185c4bfc803262b2e12cac","new-games/garage-republic-model.js?v=17":"64970aceea15222b636df955d6e3cc6d4788db75","new-games/garage-republic-race.js?v=18":"718d0fb0ac85a649055a58cc02c36f46b99b0436","new-games/garage-republic-road.js?v=19":"8db849ad88eec3695de8d5a70ffcd171b67eb006","new-games/garage-republic-scenery.js?v=15":"1e8a7f5f3a01785a7742e20040ad5df5e4cc65e3","new-games/garage-republic-showroom.js?v=16":"a93b210ea61a43834cd468dea71d99518dc58277","new-games/garage-republic-work.js?v=15":"90eacebdf77c784d36bbc5a69cdde5b2a206e74a","new-games/garage-republic.css?v=15":"e6d99feda211b961775403cee2e0e743a13561a0","new-games/garage-republic.js?v=24":"162623118fa723cd83e995d63fc13ca888796215","new-games/naval-art.js?v=1":"908027d16f1df4f827dc1279a174245b2949fe8f","new-games/parking-art.js?v=5":"e86482cd6a790ac94bc12ad315e424dcfa1c19ec","new-games/precision-parking.js?v=7":"149ec04aac98d9164934276e2bcf72b4545ee4bf","new-games/puzzle-atlas-world.js?v=1":"81c9cf5b99afd4e47089acada4bd32adb8e5db5d","new-games/puzzle-atlas.css?v=1":"aff9616a2a6a5003d2c4a84b92008165573baacd","new-games/puzzle-atlas.js?v=1":"415002f5dabc09693d359fa80c955da87684794a","new-games/quiz-bank-builder.js?rev=56b9b75d261e":"56b9b75d261ef11b7e701056c0b85e50515ba41e","new-games/quiz-bank-culture.js?v=1":"c50f0f18b60d749604dba1000b6dcd91961c02a7","new-games/quiz-bank-everyday.js?v=1":"07e8e95ea16498e9ef0a71226f4e4ae4a837a63b","new-games/quiz-bank-expansion-v3.js?v=1":"b3ebdbe4dbe86e2932985a51eb9b31125a3b8293","new-games/quiz-bank-expansion-v4.js?v=1":"8706a18a23b305776f669bb781a0d5dc887b8f59","new-games/quiz-bank-expansion-v5.js?v=1":"022f42c924ca802a889e4f7d9904518628f06613","new-games/quiz-bank-expansion-v6.js?v=1":"0d1df47e47e1e1254939f236841c30a17bee042f","new-games/quiz-bank-knowledge.js?v=1":"14c3907aa07e07b564ad045bc91c94dcf1af4f96","new-games/quiz-bank-life.js?v=1":"3116305ab6a3d2611523ed9095a46f05041a5839","new-games/quiz-bank-logic.js?v=1":"fa41e28e29a763e24433d1ffdc471d0e0927e8b9","new-games/quiz-bank-math.js?v=1":"ee1b7205a467e5147ecc0a8fbdb92f11d82e2a73","new-games/quiz-bank-stem.js?v=1":"e9b5c3330cf3fddb511f9940d11b6ff0932e239e","new-games/quiz-bank-variety-1.js?v=1":"7dc1d0b7ee1edb86ccf2deffb359dad6404da190","new-games/quiz-bank-variety-2.js?v=1":"586429e96c1cfb293bbdff38eeebf7c0b4d96620","new-games/quiz-bank-variety-3.js?v=1":"a4364e90197f3068df2fee17e70d8e3273e5a17b","new-games/quiz-bank-variety-4.js?v=1":"d20401fbd3f1d1b4540973dc93b242a12beb33fd","new-games/quiz-bank-variety-flags.js?v=1":"d294196b6404d28e1f768e9ec7f38a47ac257e77","new-games/quiz-bank-world.js?v=1":"ce0babedd246bdb2679d686889d4512e669c6573","new-games/quiz-flag-render.js?rev=ef3af359dc6a":"ef3af359dc6afc9c83c7028247c5c0065fef0648","new-games/quiz-flags-01.js?v=1":"7fce9b2e1111d0297786967eb65286045bc93339","new-games/quiz-flags-02.js?v=1":"e07d3c806b07165399a0c46cda68795dc84b3969","new-games/quiz-flags-03.js?v=1":"5a0974869403a830b43aa1b39c349ab43fc58e56","new-games/quiz-flags-04.js?v=1":"51f4be3402eecddd49cb7d436561ce799f8ca97a","new-games/quiz-flags-05.js?v=1":"e7848b95d4bc7ddab77796be1bfc86568b2f7584","new-games/quiz-flags-06.js?v=1":"eae4cbc9b95823b2de8c8cb9de2ce3de2363657e","new-games/quiz-flags-07.js?v=1":"59fe4dec012356d5439773acdac163520b4a2270","new-games/quiz-flags-08.js?v=1":"4fac82c93d4523e274e16081a17370a23be2434f","new-games/quiz-flags-09.js?v=1":"4afb460851027c63bcb820bcdf08d282d45b898c","new-games/quiz-flags-10.js?v=1":"743b872e4fbcf58ce3ec7f94cd19e030de948806","new-games/quiz-flags-11.js?v=1":"03539adb2b0b3d9ba369b978dde50a9ed961941a","new-games/quiz-flags-12.js?v=1":"eacc25f419988a9c8c21ddf06fd9ccdb0f4edf2b","new-games/quiz-flags-13.js?rev=f44b022a6343":"f44b022a63434b0223dfa2fee513d55731a7109c","new-games/quiz-flags-14.js?rev=dbed702d6423":"dbed702d64234c4fc9f767c7f2b62ec068c25bb7","new-games/quiz-flags-15.js?rev=c7df48e97c0e":"c7df48e97c0ee747c8b18829cf9967ea570d8d53","new-games/quiz-flags-16.js?rev=2629a2e21829":"2629a2e21829361af880c200419d64341671ebca","new-games/quiz-flags-17.js?rev=a389b2b479a8":"a389b2b479a84b5a12fbca5bfea40ff7dfca4387","new-games/quiz-model.js?v=7":"64232ad0f9f54b35f705c1ae1589b30ad0bbd644","new-games/quiz-questions-v2.js?rev=78f9edb5cb25":"78f9edb5cb25605e32a718c0a25082c1f63d1d9f","new-games/quiz-questions.js?v=2":"6eff5c29b39b61f8d5cad3b234a2ba6e484860b7","new-games/quiz-specials.js?rev=feae0efca4ca":"feae0efca4ca51f9ebf7bc436c8cdb1a8a6d6f57","new-games/quiz-world-flags.js?rev=f7d36af6aef8":"f7d36af6aef8af4e863ca44218ec1a7a84306901","new-games/quiz.css?rev=544a3df44289":"544a3df442891ef17438578d555c7fb021968425","new-games/quiz.js?rev=1104f7a5b68f":"1104f7a5b68fbf351826fb45815ea32dc9d120ad","new-games/schiffe-versenken.js?v=4":"04f1a9f0be5ae030d234a0827e10bd0748c30cfb","new-games/traffic-control.js?v=2":"224db617ca8762edacedff5cb16d88247af30ca6","new-games/traffic-network.js?v=1":"e13e11078fbde934921fcf1737b1c9889e448a00","new-games/vier-gewinnt.js?v=1":"58553e45427da7d10ff44d1154e530f6c338e266","notifications.js?rev=999e5c4e3aef":"999e5c4e3aef3775d74d4efb057dfbff7c8a3705","poker-table.js?v=4":"6a5434d79424eece3d0d2300735247c6b3fe333e","poker.css?v=2":"d89806219927110474075048bef539e287869819","poker.js?v=2":"a2b4b0276b4ccd45074f6215b0cc8b6cc65e5b13","previews/bball.webp":"ca089e34cfc8408f6a3a35dd0461bad478c9ab0e","previews/blackjack.webp":"0e6948f3100177f1053b09c0c3a1105eb816eddf","previews/blocks.webp":"c6f237622693e0d3fcdc6b2c895c46635365b23d","previews/chess.webp":"80634ab4d38e8949d6539e0d43e6223676705d34","previews/clash.webp":"3c125486649ba613a4aa6c642aa53e85c5ec2ff9","previews/curling.webp":"943341f822d00ee71b149122b02f3344fb9ecfb4","previews/driftduell.webp":"6b517ea607a86b01705112b979b59adc1c9bd52b","previews/elf.webp":"81089fdcde0f582c0a70f0abe6421edd3c290667","previews/fabrik.webp":"6ad8597a93eb3009e01db4cf3f8fa8e18ab33d4f","previews/garagerepublic.webp":"8d912593de9f9c217e6b3f35a5e4b7cfaa7aad2b","previews/hockey.webp":"e6151c4f1af634e796e2a6a904857e5a22cd997c","previews/ice.webp":"6e963b90c27c1157c693bde55c7512ad322f659c","previews/kicker.webp":"a218249658c316d9c79b2e0e0c05d77c084f62dd","previews/kristall.webp":"0c207535f07fb0c2fbfb4d38251269af6da325f8","previews/ludo.webp":"1a5562157f1aa8b08f5e89661861e63727fb212e","previews/maumau.webp":"437db9acfde07ba0fd90779e59b6ed459b27dc94","previews/memory.webp":"513098906f3a024aeb8e777cf088eb520b467261","previews/micro.webp":"07368e442f05d19d2d0ff084cf060f486c5b9913","previews/mini.webp":"32c827256d4c904dcabb6b6ec63fbc71f83c5ac2","previews/nereid.webp":"3ed86beb35e8006612723c61cec834bcfbbcd716","previews/poker.webp":"44838bec2d791ae87c083748d9211d7c7ed5e19d","previews/pong.webp":"42d252fbe9931b9acf829423844320927a4dab04","previews/pool.webp":"9ba2453a60666ca95e1b57cde604fc6fc1ee09e9","previews/precisionparking.webp":"c5f2de7e3c66f7c87880078e150774f3d7cc0736","previews/pulsecircuit.webp":"0dd175b1d497aa229ca756bbbb0b30ae5b9b8a4f","previews/puzzleatlas.webp":"bf361a25c2a5ca0aa0ba217b8a56acd12d4bf24f","previews/quiz.svg":"9dc43ba6f27d76a0f0f69ae1a9d95bd76551d48e","previews/quiz.webp":"0fc5e266f80e72f1fd629abf7c22756a2cd9428c","previews/racing.webp":"a1f02ddd8ba6541fa75ee884456132bb06655201","previews/react.webp":"a66bb7da818fc353c1cf3f63a8d0fa215be2ac09","previews/robotforge.webp":"266c42674c44ebc8b20b0b99c644d895501eca8a","previews/schiffeversenken.webp":"fee31a1882c6f0ae1dc1a5416b247c91c8ab3499","previews/snakes.webp":"1981f40f825ecc018478b56057ed8bd2fa34ee66","previews/solitaire.webp":"d2a9702c0030383b4fb465020d5adf5a993126db","previews/spinner.webp":"e15b26a523918e12d4fbb9abf5492c2280eb0d12","previews/spot.webp":"4957bff24006c2611eaaf23c5be4493f38c25de6","previews/sudoku.webp":"a12a05a8d5fbdd136e56e973c3253203d79d6f70","previews/sumo.webp":"463c8b5eeb5668385d04ea7f512cc5b3d8e4e0b0","previews/superbowling.webp":"b067403aa7a1a1a028accdd7b66279963ffe0b5a","previews/target.webp":"ab09479530e21d5a95c17fc93a14c67bf8444c49","previews/tdefense.webp":"a6cd49f763a341c365cd674e5c45d7a019e8da24","previews/tennis.webp":"9783d976f1913f1fdafdcf8bd6afb8f282bef28f","previews/trafficcontrol.webp":"60fba30042eda06f631ec9e6f9bf4d4da19120ce","previews/ttt.webp":"547d9d9120e686f7126d65b0b43129ec767972f9","previews/tug.webp":"76d992c87e641b47fd4cf75e213e1d3feb5ae1d5","previews/viergewinnt.webp":"93653f955d75c38a8f586e43ec17df453b9d24a1","previews/volley.webp":"96e0e5120f56fa521ac6e0295656825f45d887d0","pulse-circuit/architecture.js?v=1":"9c4cb9d0f70b1bc190c307f908bbb57354b748d6","pulse-circuit/authored-campaign.js?v=12":"7842fa4160544dddb346bf4deecb61a3dcfb8a67","pulse-circuit/campaign.js?v=8":"943807ed228eb84edbfafaf3613fd192e5cef607","pulse-circuit/game.js?rev=f0baccccee9d":"f0baccccee9da38268747e51feeb0a9b1fe2a1c1","pulse-circuit/level-layouts.js?v=2":"b2aa9daab207c5b0684380d69489f3da5677a52a","pulse-circuit/verified-layouts.js?v=6":"b9d730db4ef93208d4efb3b3e9bb338564d49d83","super-bowling/game.js?v=4":"76094ba8d341c197f3f4954c2f886c7bcd5e745d","updates.js":"65c93e01c048f80353e6bffc67fc4c8b14824e92"};
// END GENERATED APP ASSETS

// Reuse only bytes that match this release. An older worker may have cached a
// newer network response under an unchanged URL, so URL/version alone is insufficient.
async function matchingRevision(response, revision) {
  if (!response?.ok || response.redirected || !revision) return false;
  try {
    const bytes = new Uint8Array(await response.clone().arrayBuffer());
    const prefix = new TextEncoder().encode("blob " + bytes.length + "\0");
    const input = new Uint8Array(prefix.length + bytes.length);
    input.set(prefix); input.set(bytes, prefix.length);
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-1", input));
    return Array.from(digest, b => b.toString(16).padStart(2, "0")).join("") === revision;
  } catch { return false; }
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const older = (await caches.keys()).filter(key => key.startsWith("play2gether-pwa-") && key !== CACHE_NAME);
    const previous = await Promise.all(older.map(key => caches.open(key)));
    const items = Object.entries(ASSET_REVISIONS);
    // Copy cached lazy files/previews too, but never download unopened games during install.
    let cursor = 0;
    async function worker() {
      while (cursor < items.length) {
        const [path, revision] = items[cursor++];
        const url = path === "index.html" ? APP_ROOT : new URL(path, APP_ROOT).href;
        let found = false;
        for (const old of previous) {
          const response = await old.match(url);
          if (await matchingRevision(response, revision)) {
            await cache.put(url, response);
            found = true; break;
          }
        }
        if (!found && (url === APP_ROOT || APP_ASSETS.has(url))) {
          await cache.add(new Request(url, {cache: "no-cache"}));
        }
      }
    }
    await Promise.all(Array.from({length: 6}, worker));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith("play2gether-pwa-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const navigation = request.mode === "navigate";
  const app = new URL(APP_ROOT);
  const shellNavigation = navigation && (url.pathname === app.pathname || url.pathname === app.pathname + "index.html");
  const preview = url.pathname.startsWith(app.pathname + "previews/") && /^[a-z]+\.webp$/.test(url.pathname.slice((app.pathname + "previews/").length));
  if (navigation && !shellNavigation) return;
  if (!navigation && !APP_ASSETS.has(url.href) && !LAZY_ASSETS.has(url.href) && !preview) return;

  event.respondWith((async () => {
    // Cache storage can be denied or temporarily unavailable.
    // Never let this prevent a working network response from reaching the game.
    let cache;
    try { cache = await caches.open(CACHE_NAME); } catch {}
    const cacheKey = shellNavigation ? APP_ROOT : request;
    let response;
    try {
      response = await fetch(request, preview ? undefined : {cache:"no-cache"});
      if (response.ok && response.type !== "opaque" && !response.redirected) {
        try {
          if (cache) await cache.put(cacheKey, response.clone());
        } catch {
          // A working network response is still usable if cache storage is full.
        }
        return response;
      }
    } catch {
      // The precached application shell and script files remain available offline.
    }
    if (cache) {
      try {
        const cached = await cache.match(cacheKey);
        if (cached) return cached;
        if (navigation) {
          const shell = await cache.match(APP_ROOT);
          if (shell) return shell;
        }
      } catch { /* Cache lookup errors must not mask the network response. */ }
    }
    return response || new Response("Die benötigte App-Datei ist offline nicht verfügbar.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  })());
});

const notificationCopy = {
  invite: ["Spieleinladung", "Tippe, um die Einladung anzunehmen."],
  direct: ["Neue Direktnachricht", "Tippe, um den Chat zu öffnen."],
  group: ["Neue Gruppennachricht", "Tippe, um den Gruppenchat zu öffnen."],
  room: ["Neue Nachricht im Spielchat", "Tippe, um zum Spielchat zu wechseln."],
  peer: ["Neue Nachricht im Spielchat", "Tippe, um zum Spielchat zu wechseln."],
};

self.addEventListener("push", event => {
  let target;
  try { target = event.data.json(); } catch { return; }
  if (!target || !Object.hasOwn(notificationCopy, target.kind) || target.kind === "peer") return;
  const [fallbackTitle, fallbackBody] = notificationCopy[target.kind];
  const {kind, account, id, sender, ts, author, channel, preview} = target;
  const isInvite = kind === "invite";
  let title = fallbackTitle;
  if (author) title = author + (isInvite ? " lädt dich ein" : channel ? " · " + channel : "");
  const actions = !isInvite && self.Notification?.maxActions > 0
    ? [{action: "reply", title: "Antworten"}]
    : [];
  event.waitUntil(self.registration.showNotification(title, {
    body: preview || fallbackBody,
    actions,
    icon: new URL("icons/icon-192.png", APP_ROOT).href,
    tag: [target.account, target.kind, target.sender || target.id].join(":"),
    data: {kind, account, id, sender, ts},
  }));
});

function deliverToOpenPage(client, target) {
  return new Promise(resolve => {
    const channel = new MessageChannel();
    const finish = result => {
      clearTimeout(timer);
      channel.port1.close();
      resolve(result);
    };
    const timer = setTimeout(() => finish(false), 700);
    channel.port1.onmessage = () => finish(true);
    client.postMessage({ type: "open-notification", target }, [channel.port2]);
  });
}

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = event.notification.data;
  if (!target || !Object.hasOwn(notificationCopy, target.kind)) return;
  event.waitUntil((async () => {
    const app = new URL(APP_ROOT);
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      const url = new URL(client.url);
      if (url.origin !== app.origin || ![app.pathname, app.pathname + "index.html"].includes(url.pathname)) continue;
      try {
        if (await deliverToOpenPage(client, target)) {
          await client.focus();
          return;
        }
      } catch {}
    }
    app.searchParams.set("push", target.kind);
    for (const key of ["account", "id", "sender", "ts"]) {
      if (target[key] !== undefined) app.searchParams.set(key, target[key]);
    }
    await self.clients.openWindow(app.href);
  })());
});
