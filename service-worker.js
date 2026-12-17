// BEGIN GENERATED APP ASSETS (scripts/sync-app-assets.mjs)
const CACHE_NAME = "play2gether-pwa-auto-69f896b3deb675291eda";
const APP_ROOT = new URL("./", self.registration.scope).href;
const APP_ASSETS = new Set(["app/core.js?rev=6df71adbfd7d","app/dashboard-boot.js?rev=57829e9025b7","app/dashboard.css?rev=93e036b689a2","app/dashboard.js?rev=3da020bdea14","app/factory-preview.js?rev=39f669a6ae09","app/lazy-games.js?rev=882a67f02dc3","app/legal.js?rev=b4369b5d5dd8","app/online.js?rev=979775b9a428","app/recent-playtime.js?rev=a9d4e185508c","app/release-boot.js?rev=205a2fb55e46","app/save-conflicts.css?rev=efd772c40052","app/save-conflicts.js?rev=5414f27eb86d","app/site-1.css?rev=25ab06033b75","app/site-2.css?rev=3f05789700c9","app/site-3.css?rev=2f3487fb164d","app/storage-boot.js?rev=1ee721ac55aa","app/storage.js?rev=1450a9dd3d36","card-chip-picker.js?rev=d855a1529443","chat-moderation.css?rev=ef317ce52a1e","chat-moderation.js?rev=247c5188a059","direct-chat.css?v=2&rev=ce886814b29a","direct-chat.js?v=3&rev=1b8a23ff14f2","factory-empire/runtime.js?v=7&rev=abf4ee356e70","factory-empire/yard.js?v=1&rev=05346fa5c673","friend-ranks.css?v=1&rev=456419d422dd","friend-ranks.js?v=4&rev=b2f182ab8652","game-chat.css?rev=c3d271805983","game-chat.js?v=2&rev=eccc810e8eca","game-saves.js?rev=fe8f84a6ff8e","group-chat.js?v=2&rev=9c3e8d9c9777","new-games/drawing.js?v=1&rev=a4fe8f49f570","new-games/garage-republic-model.js?v=17&rev=64970aceea15","notifications.js?rev=77fe73b73405","updates.js?rev=ad2006c1b5e5"].map(name => new URL(name, APP_ROOT).href));
const LAZY_ASSETS = new Set(["app/games/bball.js?rev=1db98424fef1","app/games/blocks.js?rev=e81da81b6683","app/games/chess.js?rev=66e278be28d3","app/games/clash.js?rev=0a02fd3e4937","app/games/curling.js?rev=7e870e9f6523","app/games/elf.js?rev=786af0977441","app/games/hockey.js?rev=914c0014c11c","app/games/ice.js?rev=ecc746445c6b","app/games/kicker.js?rev=a5bc99e21555","app/games/kristall.js?rev=05d5e5c1ff7c","app/games/ludo.js?rev=1af467147b1a","app/games/ludorules.js?rev=240bfc745de3","app/games/maumau.js?rev=563bd8b367c7","app/games/memory.js?rev=84ecdebb6238","app/games/micro.js?rev=f455a9256f9d","app/games/mini.js?rev=67859b1ea421","app/games/pong.js?rev=c588b06ffee4","app/games/pool.js?rev=b735a5df0377","app/games/racing.js?rev=5bdc7ce6173e","app/games/react.js?rev=79d95011729f","app/games/snakes.js?rev=351cde77cc51","app/games/solitaire.js?rev=b7a0a654ac1f","app/games/spinner.js?rev=b7fb497b681b","app/games/spot.js?rev=bf6d112deede","app/games/sudoku.js?rev=b53609af62fe","app/games/sumo.js?rev=c33b17136ef3","app/games/target.js?rev=6e104463f629","app/games/tdefense.js?rev=e62dfa146abb","app/games/tennis.js?rev=96877e641e94","app/games/ttt.js?rev=495b58c12c4a","app/games/tug.js?rev=c7417b22efc3","app/games/volley.js?rev=3537d28dbd50","blackjack-online.js?rev=d7cca4bdb205","blackjack-table.js?v=2&rev=59e7a78e17fa","blackjack.js?v=2&rev=d3d2742fcb90","factory-empire/audio.js?rev=f3675588df74","factory-empire/campaign.js?v=2&rev=b53f81bab14d","factory-empire/catalog.js?v=17&rev=d8e91b34d7d0","factory-empire/drawing.js?v=9&rev=894ceb3f52c4","factory-empire/equipment.js?v=4&rev=41a4c6cabe07","factory-empire/game.js?rev=14488c53a9ca","factory-empire/grid.js?v=4&rev=e7a7e7a1d9b9","factory-empire/layout.js?v=18&rev=da7bb1e01690","factory-empire/story-art.js?v=1&rev=5a803d08b172","factory-empire/story.js?v=2&rev=c7f50464e33b","factory-empire/telemetry.js?rev=cb356267d828","factory-empire/terrain.js?v=13&rev=fc16b590696e","factory-empire/transport.js?v=12&rev=dc32570ed512","factory-empire/world.js?v=7&rev=4784d24ce9af","nereid/game.css?v=7&rev=b21f1de78baf","nereid/game.js?v=9&rev=b55897b798a0","new-games/atlas-coop.css?v=2&rev=9370e0cd853b","new-games/atlas-coop.js?v=2&rev=45546685d462","new-games/atlas-expedition.js?v=1&rev=ed07159581f4","new-games/drift-art.js?v=4&rev=c31e17e8950a","new-games/drift-duel.js?v=5&rev=4bfad56414b7","new-games/drift-journey.js?v=2&rev=9a78115a1a93","new-games/drift-physics.js?v=8&rev=e647551ec1c5","new-games/drift-race-model.js?v=3&rev=6d947a9ea4f4","new-games/drift-race-view.js?v=3&rev=3a7791744d50","new-games/drift-race.css?v=2&rev=76ca11ec463c","new-games/drift-race.js?rev=96db8d7a96b7","new-games/drift-route.js?v=2&rev=6ccbed365fff","new-games/garage-republic-art.js?v=15&rev=e714509c4f25","new-games/garage-republic-car-render.js?v=15&rev=18ee771216df","new-games/garage-republic-detail.js?v=15&rev=fbf885dadf94","new-games/garage-republic-race.js?v=18&rev=718d0fb0ac85","new-games/garage-republic-road.js?v=19&rev=8db849ad88ee","new-games/garage-republic-scenery.js?v=15&rev=1e8a7f5f3a01","new-games/garage-republic-showroom.js?v=16&rev=a93b210ea61a","new-games/garage-republic-work.js?v=15&rev=90eacebdf77c","new-games/garage-republic.css?v=15&rev=e6d99feda211","new-games/garage-republic.js?v=24&rev=162623118fa7","new-games/naval-art.js?v=1&rev=908027d16f1d","new-games/parking-art.js?v=5&rev=e86482cd6a79","new-games/precision-parking.js?v=7&rev=149ec04aac98","new-games/puzzle-atlas-world.js?v=1&rev=81c9cf5b99af","new-games/puzzle-atlas.css?v=1&rev=aff9616a2a6a","new-games/puzzle-atlas.js?v=1&rev=415002f5dabc","new-games/quiz-bank-builder.js?rev=56b9b75d261e","new-games/quiz-bank-culture.js?v=1&rev=c50f0f18b60d","new-games/quiz-bank-everyday.js?v=1&rev=07e8e95ea164","new-games/quiz-bank-expansion-v3.js?v=1&rev=b3ebdbe4dbe8","new-games/quiz-bank-expansion-v4.js?v=1&rev=8706a18a23b3","new-games/quiz-bank-expansion-v5.js?v=1&rev=022f42c924ca","new-games/quiz-bank-expansion-v6.js?v=1&rev=0d1df47e47e1","new-games/quiz-bank-knowledge.js?v=1&rev=14c3907aa07e","new-games/quiz-bank-life.js?v=1&rev=3116305ab6a3","new-games/quiz-bank-logic.js?v=1&rev=fa41e28e29a7","new-games/quiz-bank-math.js?v=1&rev=ee1b7205a467","new-games/quiz-bank-stem.js?v=1&rev=e9b5c3330cf3","new-games/quiz-bank-variety-1.js?v=1&rev=7dc1d0b7ee1e","new-games/quiz-bank-variety-2.js?v=1&rev=586429e96c1c","new-games/quiz-bank-variety-3.js?v=1&rev=a4364e90197f","new-games/quiz-bank-variety-4.js?v=1&rev=d20401fbd3f1","new-games/quiz-bank-variety-flags.js?v=1&rev=d294196b6404","new-games/quiz-bank-world.js?v=1&rev=ce0babedd246","new-games/quiz-flag-render.js?rev=ef3af359dc6a","new-games/quiz-flags-01.js?v=1&rev=7fce9b2e1111","new-games/quiz-flags-02.js?v=1&rev=e07d3c806b07","new-games/quiz-flags-03.js?v=1&rev=5a0974869403","new-games/quiz-flags-04.js?v=1&rev=51f4be3402ee","new-games/quiz-flags-05.js?v=1&rev=e7848b95d4bc","new-games/quiz-flags-06.js?v=1&rev=eae4cbc9b958","new-games/quiz-flags-07.js?v=1&rev=59fe4dec0123","new-games/quiz-flags-08.js?v=1&rev=4fac82c93d45","new-games/quiz-flags-09.js?v=1&rev=4afb46085102","new-games/quiz-flags-10.js?v=1&rev=743b872e4fbc","new-games/quiz-flags-11.js?v=1&rev=03539adb2b0b","new-games/quiz-flags-12.js?v=1&rev=eacc25f41998","new-games/quiz-flags-13.js?rev=f44b022a6343","new-games/quiz-flags-14.js?rev=dbed702d6423","new-games/quiz-flags-15.js?rev=c7df48e97c0e","new-games/quiz-flags-16.js?rev=2629a2e21829","new-games/quiz-flags-17.js?rev=a389b2b479a8","new-games/quiz-model.js?v=7&rev=64232ad0f9f5","new-games/quiz-questions-v2.js?rev=78f9edb5cb25","new-games/quiz-questions.js?v=2&rev=6eff5c29b39b","new-games/quiz-specials.js?rev=feae0efca4ca","new-games/quiz-world-flags.js?rev=f7d36af6aef8","new-games/quiz.css?rev=544a3df44289","new-games/quiz.js?rev=1104f7a5b68f","new-games/schiffe-versenken.js?v=4&rev=04f1a9f0be5a","new-games/traffic-control.js?v=2&rev=224db617ca87","new-games/traffic-network.js?v=1&rev=e13e11078fbd","new-games/vier-gewinnt.js?v=1&rev=58553e45427d","poker-table.js?v=4&rev=6a5434d79424","poker.css?v=2&rev=d89806219927","poker.js?v=2&rev=a2b4b0276b4c","pulse-circuit/architecture.js?v=1&rev=9c4cb9d0f70b","pulse-circuit/authored-campaign.js?v=12&rev=7842fa416054","pulse-circuit/campaign.js?v=8&rev=943807ed228e","pulse-circuit/game.js?rev=f0baccccee9d","pulse-circuit/level-layouts.js?v=2&rev=b2aa9daab207","pulse-circuit/verified-layouts.js?v=6&rev=b9d730db4ef9","super-bowling/game.js?v=4&rev=76094ba8d341"].map(name => new URL(name, APP_ROOT).href));
const ASSET_REVISIONS = {"index.html":"f0f0e1abcda0c4c4f1a81609b6d84ac5e6cfefe4","app/core.js?rev=6df71adbfd7d":"6df71adbfd7d7fdbb3dea10789a4c7e00d7def03","app/dashboard-boot.js?rev=57829e9025b7":"57829e9025b79a047a40c9cd991d6aa6e248b910","app/dashboard.css?rev=93e036b689a2":"93e036b689a2b38e964014d824e6dcd2098e6b4d","app/dashboard.js?rev=3da020bdea14":"3da020bdea14a2a5a1cefe8ae82ca7fe14095a36","app/factory-preview.js?rev=39f669a6ae09":"39f669a6ae097eebfb221975d4aa74b098fa3e1e","app/games/bball.js?rev=1db98424fef1":"1db98424fef102e0f019b0d63ac363696b612091","app/games/blocks.js?rev=e81da81b6683":"e81da81b6683a99496182dbe56018284f078b3a9","app/games/chess.js?rev=66e278be28d3":"66e278be28d3a702c31bb4096ff796d5db44e315","app/games/clash.js?rev=0a02fd3e4937":"0a02fd3e4937e8e51ce2c8f8364f142b33e094e3","app/games/curling.js?rev=7e870e9f6523":"7e870e9f6523c4fd393b1302c2dfc3cd4aea9931","app/games/elf.js?rev=786af0977441":"786af097744126b8d7dac130f525d2edecc6610f","app/games/hockey.js?rev=914c0014c11c":"914c0014c11c22d0b0ebc78d7e08c28ee18e98b6","app/games/ice.js?rev=ecc746445c6b":"ecc746445c6be10bcf976f331b0c73e359490147","app/games/kicker.js?rev=a5bc99e21555":"a5bc99e2155573290349257b08827598fadfb88e","app/games/kristall.js?rev=05d5e5c1ff7c":"05d5e5c1ff7c05e4b19ca34c75836b8150c17080","app/games/ludo.js?rev=1af467147b1a":"1af467147b1a52ead30bd4bd61f35df2c16c276d","app/games/ludorules.js?rev=240bfc745de3":"240bfc745de33d66d345f5f01656fafedc0b88fb","app/games/maumau.js?rev=563bd8b367c7":"563bd8b367c71368398483beb4add360b483263b","app/games/memory.js?rev=84ecdebb6238":"84ecdebb62386bf281aef11fcdc737fc4905840e","app/games/micro.js?rev=f455a9256f9d":"f455a9256f9dac02fcaefec95ac419e391b44435","app/games/mini.js?rev=67859b1ea421":"67859b1ea42119186469cb43e25e8f918cecb7dc","app/games/pong.js?rev=c588b06ffee4":"c588b06ffee485b8d5ed275be20da7aeab5954ef","app/games/pool.js?rev=b735a5df0377":"b735a5df03770bcc3e2a35bfc6dad9f375c8b391","app/games/racing.js?rev=5bdc7ce6173e":"5bdc7ce6173e7d03bd1059d5b526f9d4d5a4e443","app/games/react.js?rev=79d95011729f":"79d95011729f57f9d8e9abd74be96f9c806e4ecc","app/games/snakes.js?rev=351cde77cc51":"351cde77cc51da1796ffe8e978a3785eb239dd0a","app/games/solitaire.js?rev=b7a0a654ac1f":"b7a0a654ac1f6a04f7c54a466e900cc8598cb5ab","app/games/spinner.js?rev=b7fb497b681b":"b7fb497b681b2f30a766694f8fffd6bf0a553c23","app/games/spot.js?rev=bf6d112deede":"bf6d112deedec02128035bfdcf020e36fdf9e068","app/games/sudoku.js?rev=b53609af62fe":"b53609af62fe9f45587d84670a8aba7a6fe7a5ea","app/games/sumo.js?rev=c33b17136ef3":"c33b17136ef3afb2b7cd9ed148159601abe07c49","app/games/target.js?rev=6e104463f629":"6e104463f629488a02d488d7fab27ce42ae4c2ee","app/games/tdefense.js?rev=e62dfa146abb":"e62dfa146abba8baba81f524c99807df1e4384c9","app/games/tennis.js?rev=96877e641e94":"96877e641e9441a7751dd7af337ad46745a109bd","app/games/ttt.js?rev=495b58c12c4a":"495b58c12c4a809dbb9deea17f5d7b312e5e1627","app/games/tug.js?rev=c7417b22efc3":"c7417b22efc3207066e39cc921d1bfc09b51e10f","app/games/volley.js?rev=3537d28dbd50":"3537d28dbd508ec3924d39cbff333127675d0e1e","app/lazy-games.js?rev=882a67f02dc3":"882a67f02dc3307e231febc01ea164fc19ccaa27","app/legal.js?rev=b4369b5d5dd8":"b4369b5d5dd863ca70f756ba75d8df9ae7e08dd2","app/online.js?rev=979775b9a428":"979775b9a4288f5ce3d6570b6f7e72cdb96bd1b0","app/recent-playtime.js?rev=a9d4e185508c":"a9d4e185508c792cc10137c1c5be5f7e5bb43ed0","app/release-boot.js?rev=205a2fb55e46":"205a2fb55e46e276e94c7d270266c57c9abdc893","app/save-conflicts.css?rev=efd772c40052":"efd772c4005238829ab347abf1f07ed4eacd5361","app/save-conflicts.js?rev=5414f27eb86d":"5414f27eb86d014b65702e44d5e32411643e8668","app/site-1.css?rev=25ab06033b75":"25ab06033b7589bbf86857cccbc229d9a6ff6acb","app/site-2.css?rev=3f05789700c9":"3f05789700c9694addddd275bfb13ec0412f931f","app/site-3.css?rev=2f3487fb164d":"2f3487fb164d39f2244b9fa61e38fb83c7813e60","app/storage-boot.js?rev=1ee721ac55aa":"1ee721ac55aac757a6009e2395d0cb31fdc37f8a","app/storage.js?rev=1450a9dd3d36":"1450a9dd3d361c4674737ebe8dd3fad851360736","blackjack-online.js?rev=d7cca4bdb205":"d7cca4bdb205cf463416d1d5e61797731e4959be","blackjack-table.js?v=2&rev=59e7a78e17fa":"59e7a78e17fa651dc29ceb73cf96cde00ed422fc","blackjack.js?v=2&rev=d3d2742fcb90":"d3d2742fcb9094394dce83c82ae10531fc1dfef2","card-chip-picker.js?rev=d855a1529443":"d855a15294437fcb96b615c081ec6f5a69032d88","chat-moderation.css?rev=ef317ce52a1e":"ef317ce52a1e1230cc4040bdff58f3f8bcd80be3","chat-moderation.js?rev=247c5188a059":"247c5188a059adc32b9c2dc5a008b83187af2d09","direct-chat.css?v=2&rev=ce886814b29a":"ce886814b29aa3a5597623a1dbe9ae1a015b3ced","direct-chat.js?v=3&rev=1b8a23ff14f2":"1b8a23ff14f2f2ff0b0f9ad08ea74a24f366819e","factory-empire/audio.js?rev=f3675588df74":"f3675588df74928aa37c98f62f1b5cd0fc22999d","factory-empire/campaign.js?v=2&rev=b53f81bab14d":"b53f81bab14d6beb57a061f2fafa651c2444c676","factory-empire/catalog.js?v=17&rev=d8e91b34d7d0":"d8e91b34d7d0d67b9d9b9beaa11755c3447bad0c","factory-empire/drawing.js?v=9&rev=894ceb3f52c4":"894ceb3f52c48db80b5e14888cb9a35765284ade","factory-empire/equipment.js?v=4&rev=41a4c6cabe07":"41a4c6cabe076d0f2c12a7f910ed6c099c395653","factory-empire/game.js?rev=14488c53a9ca":"14488c53a9ca50437d0c39cbf87eab54385d99c7","factory-empire/grid.js?v=4&rev=e7a7e7a1d9b9":"e7a7e7a1d9b976f4d9a869d0a389aa4a62646655","factory-empire/layout.js?v=18&rev=da7bb1e01690":"da7bb1e01690183ba15c7b0cc8010c7c0b1b7f26","factory-empire/runtime.js?v=7&rev=abf4ee356e70":"abf4ee356e7099378895bcbdc1fd21bd3e1f8fe3","factory-empire/story-art.js?v=1&rev=5a803d08b172":"5a803d08b1729efd960bd23f9ec1bd5a5e2a20e2","factory-empire/story.js?v=2&rev=c7f50464e33b":"c7f50464e33b256090a23affcbe19eca6a585a23","factory-empire/telemetry.js?rev=cb356267d828":"cb356267d82871f9805c21028bb4072a040ba163","factory-empire/terrain.js?v=13&rev=fc16b590696e":"fc16b590696edd83e4755cbb21801642e4bf424b","factory-empire/transport.js?v=12&rev=dc32570ed512":"dc32570ed5120bcef5543a12362385c2a5ab20fc","factory-empire/world.js?v=7&rev=4784d24ce9af":"4784d24ce9af30f0dbeae2b183aea43f86917177","factory-empire/yard.js?v=1&rev=05346fa5c673":"05346fa5c6737dd02fa19e9c769cbb2721e63c82","friend-ranks.css?v=1&rev=456419d422dd":"456419d422ddc490b9893025c3c9a6ea32b4ac63","friend-ranks.js?v=4&rev=b2f182ab8652":"b2f182ab86522cf55a91dfcbf63c42b9daccaf7b","game-chat.css?rev=c3d271805983":"c3d2718059832ddb56e9e4cfff9d73513c244266","game-chat.js?v=2&rev=eccc810e8eca":"eccc810e8eca277855fc6da5e1116b3a2b2ba845","game-saves.js?rev=fe8f84a6ff8e":"fe8f84a6ff8e42aff4d0192d8170759c544853d4","group-chat.js?v=2&rev=9c3e8d9c9777":"9c3e8d9c9777a0ae782de13ac0ec878d2933940d","nereid/game.css?v=7&rev=b21f1de78baf":"b21f1de78baf9f66010fc363297d513723185009","nereid/game.js?v=9&rev=b55897b798a0":"b55897b798a004369f02cf274b05fd70db70faea","new-games/atlas-coop.css?v=2&rev=9370e0cd853b":"9370e0cd853b005da5ae3a8e8f8e8470103bc1e9","new-games/atlas-coop.js?v=2&rev=45546685d462":"45546685d4625787898acc991e70f92be1e3625b","new-games/atlas-expedition.js?v=1&rev=ed07159581f4":"ed07159581f4ea4e34e3a1e44da6dbaccd2abb1e","new-games/drawing.js?v=1&rev=a4fe8f49f570":"a4fe8f49f570a76ffaca4f64aa686ca81f51fc1c","new-games/drift-art.js?v=4&rev=c31e17e8950a":"c31e17e8950ae6db928797d35dd942a6c1c4c7cf","new-games/drift-duel.js?v=5&rev=4bfad56414b7":"4bfad56414b7ece94564fca5cd97cadec33e0dc8","new-games/drift-journey.js?v=2&rev=9a78115a1a93":"9a78115a1a93d075d88700d39d4ea0a06e2f6897","new-games/drift-physics.js?v=8&rev=e647551ec1c5":"e647551ec1c57cb90825766e89107f6491b87e74","new-games/drift-race-model.js?v=3&rev=6d947a9ea4f4":"6d947a9ea4f4102a307cfebfc43aeba626302da4","new-games/drift-race-view.js?v=3&rev=3a7791744d50":"3a7791744d5009e663afa6d26e9b1d36b7a4057a","new-games/drift-race.css?v=2&rev=76ca11ec463c":"76ca11ec463ce0ba62393a5bd9534ffff594d492","new-games/drift-race.js?rev=96db8d7a96b7":"96db8d7a96b7e503f17bfbb13606e22126f5da6c","new-games/drift-route.js?v=2&rev=6ccbed365fff":"6ccbed365ffff858ffc53a1ef605746ca62c704d","new-games/garage-republic-art.js?v=15&rev=e714509c4f25":"e714509c4f25aa6ec5dfc4389a81e80a30e21b40","new-games/garage-republic-car-render.js?v=15&rev=18ee771216df":"18ee771216dfe5c278863520cdf6df8575b10c41","new-games/garage-republic-detail.js?v=15&rev=fbf885dadf94":"fbf885dadf943a6914185c4bfc803262b2e12cac","new-games/garage-republic-model.js?v=17&rev=64970aceea15":"64970aceea15222b636df955d6e3cc6d4788db75","new-games/garage-republic-race.js?v=18&rev=718d0fb0ac85":"718d0fb0ac85a649055a58cc02c36f46b99b0436","new-games/garage-republic-road.js?v=19&rev=8db849ad88ee":"8db849ad88eec3695de8d5a70ffcd171b67eb006","new-games/garage-republic-scenery.js?v=15&rev=1e8a7f5f3a01":"1e8a7f5f3a01785a7742e20040ad5df5e4cc65e3","new-games/garage-republic-showroom.js?v=16&rev=a93b210ea61a":"a93b210ea61a43834cd468dea71d99518dc58277","new-games/garage-republic-work.js?v=15&rev=90eacebdf77c":"90eacebdf77c784d36bbc5a69cdde5b2a206e74a","new-games/garage-republic.css?v=15&rev=e6d99feda211":"e6d99feda211b961775403cee2e0e743a13561a0","new-games/garage-republic.js?v=24&rev=162623118fa7":"162623118fa723cd83e995d63fc13ca888796215","new-games/naval-art.js?v=1&rev=908027d16f1d":"908027d16f1df4f827dc1279a174245b2949fe8f","new-games/parking-art.js?v=5&rev=e86482cd6a79":"e86482cd6a790ac94bc12ad315e424dcfa1c19ec","new-games/precision-parking.js?v=7&rev=149ec04aac98":"149ec04aac98d9164934276e2bcf72b4545ee4bf","new-games/puzzle-atlas-world.js?v=1&rev=81c9cf5b99af":"81c9cf5b99afd4e47089acada4bd32adb8e5db5d","new-games/puzzle-atlas.css?v=1&rev=aff9616a2a6a":"aff9616a2a6a5003d2c4a84b92008165573baacd","new-games/puzzle-atlas.js?v=1&rev=415002f5dabc":"415002f5dabc09693d359fa80c955da87684794a","new-games/quiz-bank-builder.js?rev=56b9b75d261e":"56b9b75d261ef11b7e701056c0b85e50515ba41e","new-games/quiz-bank-culture.js?v=1&rev=c50f0f18b60d":"c50f0f18b60d749604dba1000b6dcd91961c02a7","new-games/quiz-bank-everyday.js?v=1&rev=07e8e95ea164":"07e8e95ea16498e9ef0a71226f4e4ae4a837a63b","new-games/quiz-bank-expansion-v3.js?v=1&rev=b3ebdbe4dbe8":"b3ebdbe4dbe86e2932985a51eb9b31125a3b8293","new-games/quiz-bank-expansion-v4.js?v=1&rev=8706a18a23b3":"8706a18a23b305776f669bb781a0d5dc887b8f59","new-games/quiz-bank-expansion-v5.js?v=1&rev=022f42c924ca":"022f42c924ca802a889e4f7d9904518628f06613","new-games/quiz-bank-expansion-v6.js?v=1&rev=0d1df47e47e1":"0d1df47e47e1e1254939f236841c30a17bee042f","new-games/quiz-bank-knowledge.js?v=1&rev=14c3907aa07e":"14c3907aa07e07b564ad045bc91c94dcf1af4f96","new-games/quiz-bank-life.js?v=1&rev=3116305ab6a3":"3116305ab6a3d2611523ed9095a46f05041a5839","new-games/quiz-bank-logic.js?v=1&rev=fa41e28e29a7":"fa41e28e29a763e24433d1ffdc471d0e0927e8b9","new-games/quiz-bank-math.js?v=1&rev=ee1b7205a467":"ee1b7205a467e5147ecc0a8fbdb92f11d82e2a73","new-games/quiz-bank-stem.js?v=1&rev=e9b5c3330cf3":"e9b5c3330cf3fddb511f9940d11b6ff0932e239e","new-games/quiz-bank-variety-1.js?v=1&rev=7dc1d0b7ee1e":"7dc1d0b7ee1edb86ccf2deffb359dad6404da190","new-games/quiz-bank-variety-2.js?v=1&rev=586429e96c1c":"586429e96c1cfb293bbdff38eeebf7c0b4d96620","new-games/quiz-bank-variety-3.js?v=1&rev=a4364e90197f":"a4364e90197f3068df2fee17e70d8e3273e5a17b","new-games/quiz-bank-variety-4.js?v=1&rev=d20401fbd3f1":"d20401fbd3f1d1b4540973dc93b242a12beb33fd","new-games/quiz-bank-variety-flags.js?v=1&rev=d294196b6404":"d294196b6404d28e1f768e9ec7f38a47ac257e77","new-games/quiz-bank-world.js?v=1&rev=ce0babedd246":"ce0babedd246bdb2679d686889d4512e669c6573","new-games/quiz-flag-render.js?rev=ef3af359dc6a":"ef3af359dc6afc9c83c7028247c5c0065fef0648","new-games/quiz-flags-01.js?v=1&rev=7fce9b2e1111":"7fce9b2e1111d0297786967eb65286045bc93339","new-games/quiz-flags-02.js?v=1&rev=e07d3c806b07":"e07d3c806b07165399a0c46cda68795dc84b3969","new-games/quiz-flags-03.js?v=1&rev=5a0974869403":"5a0974869403a830b43aa1b39c349ab43fc58e56","new-games/quiz-flags-04.js?v=1&rev=51f4be3402ee":"51f4be3402eecddd49cb7d436561ce799f8ca97a","new-games/quiz-flags-05.js?v=1&rev=e7848b95d4bc":"e7848b95d4bc7ddab77796be1bfc86568b2f7584","new-games/quiz-flags-06.js?v=1&rev=eae4cbc9b958":"eae4cbc9b95823b2de8c8cb9de2ce3de2363657e","new-games/quiz-flags-07.js?v=1&rev=59fe4dec0123":"59fe4dec012356d5439773acdac163520b4a2270","new-games/quiz-flags-08.js?v=1&rev=4fac82c93d45":"4fac82c93d4523e274e16081a17370a23be2434f","new-games/quiz-flags-09.js?v=1&rev=4afb46085102":"4afb460851027c63bcb820bcdf08d282d45b898c","new-games/quiz-flags-10.js?v=1&rev=743b872e4fbc":"743b872e4fbcf58ce3ec7f94cd19e030de948806","new-games/quiz-flags-11.js?v=1&rev=03539adb2b0b":"03539adb2b0b3d9ba369b978dde50a9ed961941a","new-games/quiz-flags-12.js?v=1&rev=eacc25f41998":"eacc25f419988a9c8c21ddf06fd9ccdb0f4edf2b","new-games/quiz-flags-13.js?rev=f44b022a6343":"f44b022a63434b0223dfa2fee513d55731a7109c","new-games/quiz-flags-14.js?rev=dbed702d6423":"dbed702d64234c4fc9f767c7f2b62ec068c25bb7","new-games/quiz-flags-15.js?rev=c7df48e97c0e":"c7df48e97c0ee747c8b18829cf9967ea570d8d53","new-games/quiz-flags-16.js?rev=2629a2e21829":"2629a2e21829361af880c200419d64341671ebca","new-games/quiz-flags-17.js?rev=a389b2b479a8":"a389b2b479a84b5a12fbca5bfea40ff7dfca4387","new-games/quiz-model.js?v=7&rev=64232ad0f9f5":"64232ad0f9f54b35f705c1ae1589b30ad0bbd644","new-games/quiz-questions-v2.js?rev=78f9edb5cb25":"78f9edb5cb25605e32a718c0a25082c1f63d1d9f","new-games/quiz-questions.js?v=2&rev=6eff5c29b39b":"6eff5c29b39b61f8d5cad3b234a2ba6e484860b7","new-games/quiz-specials.js?rev=feae0efca4ca":"feae0efca4ca51f9ebf7bc436c8cdb1a8a6d6f57","new-games/quiz-world-flags.js?rev=f7d36af6aef8":"f7d36af6aef8af4e863ca44218ec1a7a84306901","new-games/quiz.css?rev=544a3df44289":"544a3df442891ef17438578d555c7fb021968425","new-games/quiz.js?rev=1104f7a5b68f":"1104f7a5b68fbf351826fb45815ea32dc9d120ad","new-games/schiffe-versenken.js?v=4&rev=04f1a9f0be5a":"04f1a9f0be5ae030d234a0827e10bd0748c30cfb","new-games/traffic-control.js?v=2&rev=224db617ca87":"224db617ca8762edacedff5cb16d88247af30ca6","new-games/traffic-network.js?v=1&rev=e13e11078fbd":"e13e11078fbde934921fcf1737b1c9889e448a00","new-games/vier-gewinnt.js?v=1&rev=58553e45427d":"58553e45427da7d10ff44d1154e530f6c338e266","notifications.js?rev=77fe73b73405":"77fe73b7340520dfd0b1a1221f66b49064899988","poker-table.js?v=4&rev=6a5434d79424":"6a5434d79424eece3d0d2300735247c6b3fe333e","poker.css?v=2&rev=d89806219927":"d89806219927110474075048bef539e287869819","poker.js?v=2&rev=a2b4b0276b4c":"a2b4b0276b4ccd45074f6215b0cc8b6cc65e5b13","previews/bball.webp":"b4f1a9305716d7d7983adabf27dfb31bbac6547d","previews/blackjack.webp":"0e6948f3100177f1053b09c0c3a1105eb816eddf","previews/blocks.webp":"c6f237622693e0d3fcdc6b2c895c46635365b23d","previews/chess.webp":"8cc0073e9e42e8d72c02d48aa368225f4c1447cd","previews/clash.webp":"3c125486649ba613a4aa6c642aa53e85c5ec2ff9","previews/curling.webp":"943341f822d00ee71b149122b02f3344fb9ecfb4","previews/driftduell.webp":"6b517ea607a86b01705112b979b59adc1c9bd52b","previews/elf.webp":"81089fdcde0f582c0a70f0abe6421edd3c290667","previews/fabrik.webp":"102ef52743556bcd4a5c0995711db1608a2c4659","previews/garagerepublic.webp":"0f9c6cad4ca9d1b4cde2d092bb2e6567499eea4d","previews/hockey.webp":"e6151c4f1af634e796e2a6a904857e5a22cd997c","previews/ice.webp":"6e963b90c27c1157c693bde55c7512ad322f659c","previews/kicker.webp":"e2752cd71659672ebbbbc724964ff2e7d4f241d8","previews/kristall.webp":"9745a7afdb7f161774a38499c38986b042616ffa","previews/ludo.webp":"b687d3672d0692dcdbadf531d9ca4fea8b783775","previews/maumau.webp":"437db9acfde07ba0fd90779e59b6ed459b27dc94","previews/memory.webp":"513098906f3a024aeb8e777cf088eb520b467261","previews/micro.webp":"07368e442f05d19d2d0ff084cf060f486c5b9913","previews/mini.webp":"32c827256d4c904dcabb6b6ec63fbc71f83c5ac2","previews/nereid.webp":"3ed86beb35e8006612723c61cec834bcfbbcd716","previews/poker.webp":"44838bec2d791ae87c083748d9211d7c7ed5e19d","previews/pong.webp":"42d252fbe9931b9acf829423844320927a4dab04","previews/pool.webp":"8458b892981e2489f2ef6dbbd6501abbe3821a71","previews/precisionparking.webp":"c5f2de7e3c66f7c87880078e150774f3d7cc0736","previews/pulsecircuit.webp":"0dd175b1d497aa229ca756bbbb0b30ae5b9b8a4f","previews/puzzleatlas.webp":"bf361a25c2a5ca0aa0ba217b8a56acd12d4bf24f","previews/quiz.svg":"9dc43ba6f27d76a0f0f69ae1a9d95bd76551d48e","previews/quiz.webp":"0fc5e266f80e72f1fd629abf7c22756a2cd9428c","previews/racing.webp":"a1f02ddd8ba6541fa75ee884456132bb06655201","previews/react.webp":"a66bb7da818fc353c1cf3f63a8d0fa215be2ac09","previews/robotforge.webp":"266c42674c44ebc8b20b0b99c644d895501eca8a","previews/schiffeversenken.webp":"93d128a541a444edfddaa0fb856baf0480436b64","previews/snakes.webp":"1981f40f825ecc018478b56057ed8bd2fa34ee66","previews/solitaire.webp":"d2a9702c0030383b4fb465020d5adf5a993126db","previews/spinner.webp":"e15b26a523918e12d4fbb9abf5492c2280eb0d12","previews/spot.webp":"4957bff24006c2611eaaf23c5be4493f38c25de6","previews/sudoku.webp":"a12a05a8d5fbdd136e56e973c3253203d79d6f70","previews/sumo.webp":"463c8b5eeb5668385d04ea7f512cc5b3d8e4e0b0","previews/superbowling.webp":"b067403aa7a1a1a028accdd7b66279963ffe0b5a","previews/target.webp":"ab09479530e21d5a95c17fc93a14c67bf8444c49","previews/tdefense.webp":"c080db50574ff604c20c0bd08b6d14c87f31a004","previews/tennis.webp":"9783d976f1913f1fdafdcf8bd6afb8f282bef28f","previews/trafficcontrol.webp":"60fba30042eda06f631ec9e6f9bf4d4da19120ce","previews/ttt.webp":"547d9d9120e686f7126d65b0b43129ec767972f9","previews/tug.webp":"76d992c87e641b47fd4cf75e213e1d3feb5ae1d5","previews/viergewinnt.webp":"485756cc94cc945d8753d842117b007b227a5b1b","previews/volley.webp":"96e0e5120f56fa521ac6e0295656825f45d887d0","previews/werwolf.webp":"19dc5fd26a8050f729da55e5fdb2821bfdf30cec","pulse-circuit/architecture.js?v=1&rev=9c4cb9d0f70b":"9c4cb9d0f70b1bc190c307f908bbb57354b748d6","pulse-circuit/authored-campaign.js?v=12&rev=7842fa416054":"7842fa4160544dddb346bf4deecb61a3dcfb8a67","pulse-circuit/campaign.js?v=8&rev=943807ed228e":"943807ed228eb84edbfafaf3613fd192e5cef607","pulse-circuit/game.js?rev=f0baccccee9d":"f0baccccee9da38268747e51feeb0a9b1fe2a1c1","pulse-circuit/level-layouts.js?v=2&rev=b2aa9daab207":"b2aa9daab207c5b0684380d69489f3da5677a52a","pulse-circuit/verified-layouts.js?v=6&rev=b9d730db4ef9":"b9d730db4ef93208d4efb3b3e9bb338564d49d83","super-bowling/game.js?v=4&rev=76094ba8d341":"76094ba8d341c197f3f4954c2f886c7bcd5e745d","updates.js?rev=ad2006c1b5e5":"ad2006c1b5e5317da79d4f979e920cf642ba431c"};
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
    return Array.from(digest, b => b.toString(16).padStart(2, "0")).join("").startsWith(revision);
  } catch { return false; }
}

async function ownCaches() {
  try { return (await caches.keys()).filter(key => key.startsWith("play2gether-pwa-")); }
  catch { return []; }
}
async function previousResponse(key, revision) {
  for (const name of (await ownCaches()).reverse()) {
    if (name === CACHE_NAME) continue;
    try {
      const response = await (await caches.open(name)).match(key);
      if (await matchingRevision(response, revision)) return response;
    } catch {}
  }
}
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    let cache;
    try { cache = await caches.open(CACHE_NAME); } catch { await self.skipWaiting(); return; }
    const items = Object.entries(ASSET_REVISIONS);
    let cursor = 0;
    async function worker() {
      while (cursor < items.length) {
        const [path, revision] = items[cursor++];
        const url = path === "index.html" ? APP_ROOT : new URL(path, APP_ROOT).href;
        try {
          const old = await previousResponse(url, revision);
          if (old) { await cache.put(url, old); continue; }
          if (url !== APP_ROOT && !APP_ASSETS.has(url)) continue;
          const response = await fetch(new Request(url, {cache: "reload"}));
          if (await matchingRevision(response, revision)) await cache.put(url, response);
        } catch { /* One failed optional cache write must not block worker updates. */ }
      }
    }
    await Promise.all(Array.from({length: 6}, worker));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    // Keep one previous release for tabs still running that version.
    const previous = (await ownCaches()).filter(key => key !== CACHE_NAME);
    await Promise.all(previous.slice(0, -1).map(key => caches.delete(key).catch(()=>{})));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const navigation = request.mode === "navigate", app = new URL(APP_ROOT);
  const shellNavigation = navigation && (url.pathname === app.pathname || url.pathname === app.pathname + "index.html");
  const preview = url.pathname.startsWith(app.pathname + "previews/") && /^[a-z]+\.webp$/.test(url.pathname.slice((app.pathname + "previews/").length));
  const canonical = new URL(url.href); canonical.searchParams.delete("p2g-retry");
  const relative = canonical.pathname.slice(app.pathname.length) + canonical.search;
  const pinned = url.pathname.startsWith(app.pathname) && /\.(?:js|css)$/.test(url.pathname) && /^[a-f0-9]{12}$/.test(url.searchParams.get("rev") || "");
  if (navigation && !shellNavigation) return;
  if (!navigation && !APP_ASSETS.has(canonical.href) && !LAZY_ASSETS.has(canonical.href) && !preview && !pinned) return;
  const revision = shellNavigation ? ASSET_REVISIONS["index.html"] : ASSET_REVISIONS[relative] || (pinned ? url.searchParams.get("rev") : null);
  event.respondWith((async () => {
    let cache; try { cache = await caches.open(CACHE_NAME); } catch {}
    const cacheKey = shellNavigation ? APP_ROOT : canonical.href;
    let response;
    try {
      response = await fetch(request, preview ? undefined : {cache:"no-store"});
      if (response.ok && response.type !== "opaque" && !response.redirected) {
        const matches = !revision || await matchingRevision(response, revision);
        // A newer HTML document can boot itself; never cache it as an older release.
        if (matches || shellNavigation || preview) {
          if (matches && cache) try { await cache.put(cacheKey, response.clone()); } catch {}
          return response;
        }
        // Never execute newer/older bytes under an incompatible script URL.
        response = undefined;
      }
    } catch {}
    if (cache) try {
      const cached = await cache.match(cacheKey);
      if (cached && (!revision || await matchingRevision(cached, revision))) return cached;
    } catch {}
    if (revision) {
      const previous = await previousResponse(cacheKey, revision);
      if (previous) return previous;
    }
    return response || new Response("Die benötigte App-Datei ist nicht in der passenden Version verfügbar.", {
      status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" }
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
