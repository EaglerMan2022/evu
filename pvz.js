// include: shell.js
// include: minimum_runtime_check.js
// end include: minimum_runtime_check.js
// The Module object: Our interface to the outside world. We import
// and export values on it. There are various ways Module can be used:
// 1. Not defined. We create it here
// 2. A function parameter, function(moduleArg) => Promise<Module>
// 3. pre-run appended it, var Module = {}; ..generated code..
// 4. External script tag defines var Module.
// We need to check if Module already exists (e.g. case 3 above).
// Substitution will be replaced with actual code on later stage of the build,
// this way Closure Compiler will not mangle it (e.g. case 4. above).
// Note that if you want to run closure, and also to use Module
// after the generated code, you will need to define   var Module = {};
// before the code. Then that object will be used in the code, and you
// can continue to use Module afterwards as well.
var Module = typeof Module !== 'undefined' ? Module : {};

// Determine the runtime environment we are in. You can customize this by
// setting the ENVIRONMENT setting at compile time (see settings.js).

// Attempt to auto-detect the environment
var ENVIRONMENT_IS_WEB = !!globalThis.window;
var ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope;
// N.b. Electron.js environment is simultaneously a NODE-environment, but
// also a web environment.
var ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != 'renderer';
var ENVIRONMENT_IS_SHELL = !ENVIRONMENT_IS_WEB && !ENVIRONMENT_IS_NODE && !ENVIRONMENT_IS_WORKER;

// --pre-jses are emitted after the Module integration code, so that they can
// refer to Module (if they choose; they can also define Module)
// include: C:\Users\gcool\AppData\Local\Temp\tmpemkspix5.js

  if (!Module['expectedDataFileDownloads']) Module['expectedDataFileDownloads'] = 0;
  Module['expectedDataFileDownloads']++;
  (() => {
    // Do not attempt to redownload the virtual filesystem data when in a pthread or a Wasm Worker context.
    var isPthread = typeof ENVIRONMENT_IS_PTHREAD !== 'undefined' && ENVIRONMENT_IS_PTHREAD;
    var isWasmWorker = typeof ENVIRONMENT_IS_WASM_WORKER !== 'undefined' && ENVIRONMENT_IS_WASM_WORKER;
    if (isPthread || isWasmWorker) return;
    var isNode = globalThis.process && globalThis.process.versions && globalThis.process.versions.node && globalThis.process.type != 'renderer';
    async function loadPackage(metadata) {

      var PACKAGE_PATH = '';
      if (typeof window === 'object') {
        PACKAGE_PATH = window['encodeURIComponent'](window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/')) + '/');
      } else if (typeof process === 'undefined' && typeof location !== 'undefined') {
        // web worker
        PACKAGE_PATH = encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf('/')) + '/');
      }
      var PACKAGE_NAME = 'C:/Users/gcool/Downloads/project dave for github/Project D4v3/PvZ-Quality-of-the-Lawn-Decompile-main/port/build/pvz.data';
      var REMOTE_PACKAGE_BASE = 'pvz.data';
      var REMOTE_PACKAGE_NAME = Module['locateFile'] ? Module['locateFile'](REMOTE_PACKAGE_BASE, '') : REMOTE_PACKAGE_BASE;
      var REMOTE_PACKAGE_SIZE = metadata['remote_package_size'];

      async function fetchRemotePackage(packageName, packageSize) {
        if (isNode) {
          var contents = require('fs').readFileSync(packageName);
          return new Uint8Array(contents).buffer;
        }
        if (!Module['dataFileDownloads']) Module['dataFileDownloads'] = {};
        try {
          var response = await fetch(packageName);
        } catch (e) {
          throw new Error(`Network Error: ${packageName}`, {e});
        }
        if (!response.ok) {
          throw new Error(`${response.status}: ${response.url}`);
        }

        const chunks = [];
        const headers = response.headers;
        const total = Number(headers.get('Content-Length') || packageSize);
        let loaded = 0;

        Module['setStatus'] && Module['setStatus']('Downloading data...');
        const reader = response.body.getReader();

        while (1) {
          var {done, value} = await reader.read();
          if (done) break;
          chunks.push(value);
          loaded += value.length;
          Module['dataFileDownloads'][packageName] = {loaded, total};

          let totalLoaded = 0;
          let totalSize = 0;

          for (const download of Object.values(Module['dataFileDownloads'])) {
            totalLoaded += download.loaded;
            totalSize += download.total;
          }

          Module['setStatus'] && Module['setStatus'](`Downloading data... (${totalLoaded}/${totalSize})`);
        }

        const packageData = new Uint8Array(chunks.map((c) => c.length).reduce((a, b) => a + b, 0));
        let offset = 0;
        for (const chunk of chunks) {
          packageData.set(chunk, offset);
          offset += chunk.length;
        }
        return packageData.buffer;
      }

      var fetchPromise;
      var fetched = Module['getPreloadedPackage'] && Module['getPreloadedPackage'](REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);

      if (!fetched) {
        // Note that we don't use await here because we want to execute the
        // the rest of this function immediately.
        fetchPromise = fetchRemotePackage(REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);
      }

    async function runWithFS(Module) {

      function assert(check, msg) {
        if (!check) throw new Error(msg);
      }
Module['FS_createPath']("/", "compiled", true, true);
Module['FS_createPath']("/compiled", "particles", true, true);
Module['FS_createPath']("/compiled", "reanim", true, true);
Module['FS_createPath']("/", "data", true, true);
Module['FS_createPath']("/", "images", true, true);
Module['FS_createPath']("/images", "achievementEasterEggs", true, true);
Module['FS_createPath']("/images", "quickplay", true, true);
Module['FS_createPath']("/", "particles", true, true);
Module['FS_createPath']("/", "properties", true, true);
Module['FS_createPath']("/", "reanim", true, true);
Module['FS_createPath']("/reanim", "Concept_Zombie", true, true);
Module['FS_createPath']("/", "sounds", true, true);

      async function processPackageData(arrayBuffer) {
        assert(arrayBuffer, 'Loading data file failed.');
        assert(arrayBuffer.constructor.name === ArrayBuffer.name, 'bad input to processPackageData ' + arrayBuffer.constructor.name);
        var byteArray = new Uint8Array(arrayBuffer);
        var curr;
        // Reuse the bytearray from the XHR as the source for file reads.
          for (var file of metadata['files']) {
            var name = file['filename'];
            var data = byteArray.subarray(file['start'], file['end']);
            // canOwn this data in the filesystem, it is a slice into the heap that will never change
        Module['FS_createDataFile'](name, null, data, true, true, true);
          }
          Module['removeRunDependency']('datafile_C:/Users/gcool/Downloads/project dave for github/Project D4v3/PvZ-Quality-of-the-Lawn-Decompile-main/port/build/pvz.data');
      }
      Module['addRunDependency']('datafile_C:/Users/gcool/Downloads/project dave for github/Project D4v3/PvZ-Quality-of-the-Lawn-Decompile-main/port/build/pvz.data');

      if (!Module['preloadResults']) Module['preloadResults'] = {};

      Module['preloadResults'][PACKAGE_NAME] = {fromCache: false};
      if (!fetched) {
        fetched = await fetchPromise;
      }
      await processPackageData(fetched);

    }
    // Detect whether the module JS file has already been loaded.
    if (Module['FS_createPath']) {
      runWithFS(Module);
    } else {
      if (!Module['preRun']) Module['preRun'] = [];
      Module['preRun'].push(runWithFS); // FS is not initialized yet, wait for it
    }

    }
    loadPackage({"files": [{"filename": "/compiled/particles/Award.xml.compiled", "start": 0, "end": 1029}, {"filename": "/compiled/particles/AwardPickupArrow.xml.compiled", "start": 1029, "end": 1312}, {"filename": "/compiled/particles/BlastMark.xml.compiled", "start": 1312, "end": 1439}, {"filename": "/compiled/particles/BossExplosion.xml.compiled", "start": 1439, "end": 2089}, {"filename": "/compiled/particles/BossIceBallTrail.xml.compiled", "start": 2089, "end": 2406}, {"filename": "/compiled/particles/ButterSplat.xml.compiled", "start": 2406, "end": 2658}, {"filename": "/compiled/particles/CabbageSplat.xml.compiled", "start": 2658, "end": 3019}, {"filename": "/compiled/particles/CatapultExplosion.xml.compiled", "start": 3019, "end": 3975}, {"filename": "/compiled/particles/CoinPickupArrow.xml.compiled", "start": 3975, "end": 4169}, {"filename": "/compiled/particles/Credits_RaysWipe.xml.compiled", "start": 4169, "end": 5081}, {"filename": "/compiled/particles/Credits_Strobe.xml.compiled", "start": 5081, "end": 5247}, {"filename": "/compiled/particles/Credits_ZombieHeadWipe.xml.compiled", "start": 5247, "end": 5632}, {"filename": "/compiled/particles/Credits_fog.xml.compiled", "start": 5632, "end": 5895}, {"filename": "/compiled/particles/Daisy.xml.compiled", "start": 5895, "end": 6128}, {"filename": "/compiled/particles/DancerRise.xml.compiled", "start": 6128, "end": 6645}, {"filename": "/compiled/particles/DiggerRise.xml.compiled", "start": 6645, "end": 6926}, {"filename": "/compiled/particles/DiggerTunnel.xml.compiled", "start": 6926, "end": 7422}, {"filename": "/compiled/particles/Doom.xml.compiled", "start": 7422, "end": 8828}, {"filename": "/compiled/particles/Dust_Foot.xml.compiled", "start": 8828, "end": 9093}, {"filename": "/compiled/particles/Dust_Squash.xml.compiled", "start": 9093, "end": 9432}, {"filename": "/compiled/particles/FireballDeath.xml.compiled", "start": 9432, "end": 9722}, {"filename": "/compiled/particles/Fireball_Trail.xml.compiled", "start": 9722, "end": 10126}, {"filename": "/compiled/particles/FumeCloud.xml.compiled", "start": 10126, "end": 10411}, {"filename": "/compiled/particles/GloomCloud.xml.compiled", "start": 10411, "end": 11242}, {"filename": "/compiled/particles/GraveBuster.xml.compiled", "start": 11242, "end": 11524}, {"filename": "/compiled/particles/GraveBusterDie.xml.compiled", "start": 11524, "end": 11797}, {"filename": "/compiled/particles/GraveStoneRise.xml.compiled", "start": 11797, "end": 12117}, {"filename": "/compiled/particles/IceSparkle.xml.compiled", "start": 12117, "end": 12294}, {"filename": "/compiled/particles/IceTrail.trail.compiled", "start": 12294, "end": 12395}, {"filename": "/compiled/particles/IceTrap.xml.compiled", "start": 12395, "end": 12775}, {"filename": "/compiled/particles/IceTrapRelease.xml.compiled", "start": 12775, "end": 13030}, {"filename": "/compiled/particles/IceTrapZombie.xml.compiled", "start": 13030, "end": 13273}, {"filename": "/compiled/particles/IceballDeath.xml.compiled", "start": 13273, "end": 13525}, {"filename": "/compiled/particles/Iceball_Trail.xml.compiled", "start": 13525, "end": 13723}, {"filename": "/compiled/particles/ImitaterMorph.xml.compiled", "start": 13723, "end": 14109}, {"filename": "/compiled/particles/JackExplode.xml.compiled", "start": 14109, "end": 14803}, {"filename": "/compiled/particles/LanternShine.xml.compiled", "start": 14803, "end": 15013}, {"filename": "/compiled/particles/MelonImpact.xml.compiled", "start": 15013, "end": 15286}, {"filename": "/compiled/particles/MindControl.xml.compiled", "start": 15286, "end": 15530}, {"filename": "/compiled/particles/MowerCloud.xml.compiled", "start": 15530, "end": 15970}, {"filename": "/compiled/particles/MoweredZombieArm.xml.compiled", "start": 15970, "end": 16234}, {"filename": "/compiled/particles/MoweredZombieHead.xml.compiled", "start": 16234, "end": 16479}, {"filename": "/compiled/particles/PeaSplat.xml.compiled", "start": 16479, "end": 16839}, {"filename": "/compiled/particles/Pinata.xml.compiled", "start": 16839, "end": 17113}, {"filename": "/compiled/particles/Planting.xml.compiled", "start": 17113, "end": 17361}, {"filename": "/compiled/particles/PlantingPool.xml.compiled", "start": 17361, "end": 17617}, {"filename": "/compiled/particles/PoolSparkly.xml.compiled", "start": 17617, "end": 17935}, {"filename": "/compiled/particles/PoolSplash.xml.compiled", "start": 17935, "end": 18184}, {"filename": "/compiled/particles/PopcornSplash.xml.compiled", "start": 18184, "end": 18415}, {"filename": "/compiled/particles/PortalCircle.xml.compiled", "start": 18415, "end": 18670}, {"filename": "/compiled/particles/PortalSquare.xml.compiled", "start": 18670, "end": 18916}, {"filename": "/compiled/particles/PotatoMine.xml.compiled", "start": 18916, "end": 19661}, {"filename": "/compiled/particles/PotatoMineRise.xml.compiled", "start": 19661, "end": 19981}, {"filename": "/compiled/particles/PottedPlantGlow.xml.compiled", "start": 19981, "end": 20359}, {"filename": "/compiled/particles/PottedWaterPlantGlow.xml.compiled", "start": 20359, "end": 20748}, {"filename": "/compiled/particles/PottedZenGlow.xml.compiled", "start": 20748, "end": 21003}, {"filename": "/compiled/particles/Pow.xml.compiled", "start": 21003, "end": 21186}, {"filename": "/compiled/particles/Powie.xml.compiled", "start": 21186, "end": 21673}, {"filename": "/compiled/particles/PresentPickup.xml.compiled", "start": 21673, "end": 22153}, {"filename": "/compiled/particles/PuffShroomMuzzle.xml.compiled", "start": 22153, "end": 22416}, {"filename": "/compiled/particles/PuffShroomTrail.xml.compiled", "start": 22416, "end": 22726}, {"filename": "/compiled/particles/PuffSplat.xml.compiled", "start": 22726, "end": 22978}, {"filename": "/compiled/particles/ScreenFlash.xml.compiled", "start": 22978, "end": 23162}, {"filename": "/compiled/particles/SeedPacket.xml.compiled", "start": 23162, "end": 23440}, {"filename": "/compiled/particles/SeedPacketFlash.xml.compiled", "start": 23440, "end": 23596}, {"filename": "/compiled/particles/SeedPacketPick.xml.compiled", "start": 23596, "end": 23820}, {"filename": "/compiled/particles/SnowPeaPuff.xml.compiled", "start": 23820, "end": 24239}, {"filename": "/compiled/particles/SnowPeaSplat.xml.compiled", "start": 24239, "end": 24608}, {"filename": "/compiled/particles/SnowPeaTrail.xml.compiled", "start": 24608, "end": 24914}, {"filename": "/compiled/particles/SodRoll.xml.compiled", "start": 24914, "end": 25212}, {"filename": "/compiled/particles/StarSplat.xml.compiled", "start": 25212, "end": 25572}, {"filename": "/compiled/particles/Starburst.xml.compiled", "start": 25572, "end": 26044}, {"filename": "/compiled/particles/TallNutBlock.xml.compiled", "start": 26044, "end": 26309}, {"filename": "/compiled/particles/TrophySparkle.xml.compiled", "start": 26309, "end": 26593}, {"filename": "/compiled/particles/UmbrellaReflect.xml.compiled", "start": 26593, "end": 26809}, {"filename": "/compiled/particles/UpsellArrow.xml.compiled", "start": 26809, "end": 27039}, {"filename": "/compiled/particles/VaseShatter.xml.compiled", "start": 27039, "end": 27306}, {"filename": "/compiled/particles/VaseShatterLeaf.xml.compiled", "start": 27306, "end": 27572}, {"filename": "/compiled/particles/VaseShatterZombie.xml.compiled", "start": 27572, "end": 27841}, {"filename": "/compiled/particles/WallnutEatLarge.xml.compiled", "start": 27841, "end": 28130}, {"filename": "/compiled/particles/WallnutEatSmall.xml.compiled", "start": 28130, "end": 28400}, {"filename": "/compiled/particles/WhackAZombieRise.xml.compiled", "start": 28400, "end": 28905}, {"filename": "/compiled/particles/WinterMelonImpact.xml.compiled", "start": 28905, "end": 29177}, {"filename": "/compiled/particles/ZamboniExplosion.xml.compiled", "start": 29177, "end": 30112}, {"filename": "/compiled/particles/ZamboniExplosion2.xml.compiled", "start": 30112, "end": 31113}, {"filename": "/compiled/particles/ZamboniSmoke.xml.compiled", "start": 31113, "end": 31445}, {"filename": "/compiled/particles/ZamboniTire.xml.compiled", "start": 31445, "end": 31847}, {"filename": "/compiled/particles/ZombieArm.xml.compiled", "start": 31847, "end": 32082}, {"filename": "/compiled/particles/ZombieBalloonHead.xml.compiled", "start": 32082, "end": 32596}, {"filename": "/compiled/particles/ZombieDoor.xml.compiled", "start": 32596, "end": 32851}, {"filename": "/compiled/particles/ZombieFlag.xml.compiled", "start": 32851, "end": 33130}, {"filename": "/compiled/particles/ZombieFutureGlasses.xml.compiled", "start": 33130, "end": 33414}, {"filename": "/compiled/particles/ZombieHead.xml.compiled", "start": 33414, "end": 33679}, {"filename": "/compiled/particles/ZombieHeadLight.xml.compiled", "start": 33679, "end": 33942}, {"filename": "/compiled/particles/ZombieHeadPool.xml.compiled", "start": 33942, "end": 34162}, {"filename": "/compiled/particles/ZombieHelmet.xml.compiled", "start": 34162, "end": 34423}, {"filename": "/compiled/particles/ZombieLadder.xml.compiled", "start": 34423, "end": 34683}, {"filename": "/compiled/particles/ZombieMustache.xml.compiled", "start": 34683, "end": 34965}, {"filename": "/compiled/particles/ZombieNewspaper.xml.compiled", "start": 34965, "end": 35219}, {"filename": "/compiled/particles/ZombieNewspaperHead.xml.compiled", "start": 35219, "end": 35621}, {"filename": "/compiled/particles/ZombiePail.xml.compiled", "start": 35621, "end": 35872}, {"filename": "/compiled/particles/ZombiePogo.xml.compiled", "start": 35872, "end": 36118}, {"filename": "/compiled/particles/ZombiePogoHead.xml.compiled", "start": 36118, "end": 36528}, {"filename": "/compiled/particles/ZombieRise.xml.compiled", "start": 36528, "end": 37245}, {"filename": "/compiled/particles/ZombieTrafficCone.xml.compiled", "start": 37245, "end": 37500}, {"filename": "/compiled/particles/Zombie_boss_fireball.xml.compiled", "start": 37500, "end": 37879}, {"filename": "/compiled/particles/Zombie_seaweed.xml.compiled", "start": 37879, "end": 38041}, {"filename": "/compiled/reanim/Blover.reanim.compiled", "start": 38041, "end": 42373}, {"filename": "/compiled/reanim/Cabbagepult.reanim.compiled", "start": 42373, "end": 53630}, {"filename": "/compiled/reanim/Cactus.reanim.compiled", "start": 53630, "end": 64603}, {"filename": "/compiled/reanim/Caltrop.reanim.compiled", "start": 64603, "end": 66661}, {"filename": "/compiled/reanim/Cattail.reanim.compiled", "start": 66661, "end": 70754}, {"filename": "/compiled/reanim/CherryBomb.reanim.compiled", "start": 70754, "end": 76034}, {"filename": "/compiled/reanim/Chomper.reanim.compiled", "start": 76034, "end": 98538}, {"filename": "/compiled/reanim/CobCannon.reanim.compiled", "start": 98538, "end": 105884}, {"filename": "/compiled/reanim/Coffeebean.reanim.compiled", "start": 105884, "end": 106630}, {"filename": "/compiled/reanim/Coin_gold.reanim.compiled", "start": 106630, "end": 107705}, {"filename": "/compiled/reanim/Coin_silver.reanim.compiled", "start": 107705, "end": 108651}, {"filename": "/compiled/reanim/Cornpult.reanim.compiled", "start": 108651, "end": 119715}, {"filename": "/compiled/reanim/CrazyDave.reanim.compiled", "start": 119715, "end": 159726}, {"filename": "/compiled/reanim/Credits_Anyhour.reanim.compiled", "start": 159726, "end": 163034}, {"filename": "/compiled/reanim/Credits_BigBrain.reanim.compiled", "start": 163034, "end": 163342}, {"filename": "/compiled/reanim/Credits_Bossdance.reanim.compiled", "start": 163342, "end": 165904}, {"filename": "/compiled/reanim/Credits_CrazyDave.reanim.compiled", "start": 165904, "end": 171974}, {"filename": "/compiled/reanim/Credits_DiscoLights.reanim.compiled", "start": 171974, "end": 172436}, {"filename": "/compiled/reanim/Credits_Flower_petals.reanim.compiled", "start": 172436, "end": 172904}, {"filename": "/compiled/reanim/Credits_Football.reanim.compiled", "start": 172904, "end": 173741}, {"filename": "/compiled/reanim/Credits_Infantry.reanim.compiled", "start": 173741, "end": 174376}, {"filename": "/compiled/reanim/Credits_Jackbox.reanim.compiled", "start": 174376, "end": 174843}, {"filename": "/compiled/reanim/Credits_Main.reanim.compiled", "start": 174843, "end": 180748}, {"filename": "/compiled/reanim/Credits_Main2.reanim.compiled", "start": 180748, "end": 187172}, {"filename": "/compiled/reanim/Credits_Main3.reanim.compiled", "start": 187172, "end": 211066}, {"filename": "/compiled/reanim/Credits_SolarPower.reanim.compiled", "start": 211066, "end": 213812}, {"filename": "/compiled/reanim/Credits_Throat.reanim.compiled", "start": 213812, "end": 215742}, {"filename": "/compiled/reanim/Credits_Tombstones.reanim.compiled", "start": 215742, "end": 216108}, {"filename": "/compiled/reanim/Credits_WeAreTheUndead.reanim.compiled", "start": 216108, "end": 217778}, {"filename": "/compiled/reanim/Credits_ZombieArmy1.reanim.compiled", "start": 217778, "end": 218994}, {"filename": "/compiled/reanim/Credits_ZombieArmy2.reanim.compiled", "start": 218994, "end": 219925}, {"filename": "/compiled/reanim/Credits_stage.reanim.compiled", "start": 219925, "end": 220745}, {"filename": "/compiled/reanim/Diamond.reanim.compiled", "start": 220745, "end": 221185}, {"filename": "/compiled/reanim/Digger_rising_dirt.reanim.compiled", "start": 221185, "end": 221394}, {"filename": "/compiled/reanim/DoomShroom.reanim.compiled", "start": 221394, "end": 223640}, {"filename": "/compiled/reanim/FinalWave.reanim.compiled", "start": 223640, "end": 223931}, {"filename": "/compiled/reanim/FirePea.reanim.compiled", "start": 223931, "end": 225179}, {"filename": "/compiled/reanim/Fumeshroom.reanim.compiled", "start": 225179, "end": 227845}, {"filename": "/compiled/reanim/Garlic.reanim.compiled", "start": 227845, "end": 229180}, {"filename": "/compiled/reanim/GatlingPea.reanim.compiled", "start": 229180, "end": 237147}, {"filename": "/compiled/reanim/GloomShroom.reanim.compiled", "start": 237147, "end": 242831}, {"filename": "/compiled/reanim/GoldMagnet.reanim.compiled", "start": 242831, "end": 251128}, {"filename": "/compiled/reanim/Gravebuster.reanim.compiled", "start": 251128, "end": 255682}, {"filename": "/compiled/reanim/Hammer.reanim.compiled", "start": 255682, "end": 256478}, {"filename": "/compiled/reanim/Hypnoshroom.reanim.compiled", "start": 256478, "end": 258911}, {"filename": "/compiled/reanim/Iceshroom.reanim.compiled", "start": 258911, "end": 259774}, {"filename": "/compiled/reanim/Imitater.reanim.compiled", "start": 259774, "end": 264470}, {"filename": "/compiled/reanim/Jalapeno.reanim.compiled", "start": 264470, "end": 267152}, {"filename": "/compiled/reanim/LawnMower.reanim.compiled", "start": 267152, "end": 270409}, {"filename": "/compiled/reanim/LawnMoweredZombie.reanim.compiled", "start": 270409, "end": 270614}, {"filename": "/compiled/reanim/Lilypad.reanim.compiled", "start": 270614, "end": 270819}, {"filename": "/compiled/reanim/LoadBar_Zombiehead.reanim.compiled", "start": 270819, "end": 272994}, {"filename": "/compiled/reanim/LoadBar_sprout.reanim.compiled", "start": 272994, "end": 274215}, {"filename": "/compiled/reanim/Magnetshroom.reanim.compiled", "start": 274215, "end": 282717}, {"filename": "/compiled/reanim/Marigold.reanim.compiled", "start": 282717, "end": 286791}, {"filename": "/compiled/reanim/Melonpult.reanim.compiled", "start": 286791, "end": 294468}, {"filename": "/compiled/reanim/PeaShooter.reanim.compiled", "start": 294468, "end": 304063}, {"filename": "/compiled/reanim/PeaShooterSingle.reanim.compiled", "start": 304063, "end": 310292}, {"filename": "/compiled/reanim/Plantern.reanim.compiled", "start": 310292, "end": 313811}, {"filename": "/compiled/reanim/PoolCleaner.reanim.compiled", "start": 313811, "end": 318043}, {"filename": "/compiled/reanim/Portal_Circle.reanim.compiled", "start": 318043, "end": 319203}, {"filename": "/compiled/reanim/Portal_Square.reanim.compiled", "start": 319203, "end": 320540}, {"filename": "/compiled/reanim/Pot.reanim.compiled", "start": 320540, "end": 321958}, {"filename": "/compiled/reanim/PotatoMine.reanim.compiled", "start": 321958, "end": 325110}, {"filename": "/compiled/reanim/Puff.reanim.compiled", "start": 325110, "end": 325406}, {"filename": "/compiled/reanim/Puffshroom.reanim.compiled", "start": 325406, "end": 327343}, {"filename": "/compiled/reanim/Pumpkin.reanim.compiled", "start": 327343, "end": 327837}, {"filename": "/compiled/reanim/Rain_circle.reanim.compiled", "start": 327837, "end": 328477}, {"filename": "/compiled/reanim/Rain_splash.reanim.compiled", "start": 328477, "end": 328712}, {"filename": "/compiled/reanim/Rake.reanim.compiled", "start": 328712, "end": 329074}, {"filename": "/compiled/reanim/RoofCleaner.reanim.compiled", "start": 329074, "end": 329964}, {"filename": "/compiled/reanim/ScaredyShroom.reanim.compiled", "start": 329964, "end": 337078}, {"filename": "/compiled/reanim/SeaShroom.reanim.compiled", "start": 337078, "end": 341003}, {"filename": "/compiled/reanim/SelectorScreen.reanim.compiled", "start": 341003, "end": 363025}, {"filename": "/compiled/reanim/SlotMachine.reanim.compiled", "start": 363025, "end": 363497}, {"filename": "/compiled/reanim/SnowPea.reanim.compiled", "start": 363497, "end": 371060}, {"filename": "/compiled/reanim/SodRoll.reanim.compiled", "start": 371060, "end": 372566}, {"filename": "/compiled/reanim/SpikeRock.reanim.compiled", "start": 372566, "end": 376986}, {"filename": "/compiled/reanim/SplitPea.reanim.compiled", "start": 376986, "end": 383573}, {"filename": "/compiled/reanim/Squash.reanim.compiled", "start": 383573, "end": 386493}, {"filename": "/compiled/reanim/Starfruit.reanim.compiled", "start": 386493, "end": 388981}, {"filename": "/compiled/reanim/StartReadySetPlant.reanim.compiled", "start": 388981, "end": 389350}, {"filename": "/compiled/reanim/Stinky.reanim.compiled", "start": 389350, "end": 392670}, {"filename": "/compiled/reanim/Sun.reanim.compiled", "start": 392670, "end": 393313}, {"filename": "/compiled/reanim/SunFlower.reanim.compiled", "start": 393313, "end": 401925}, {"filename": "/compiled/reanim/SunShroom.reanim.compiled", "start": 401925, "end": 403759}, {"filename": "/compiled/reanim/Tallnut.reanim.compiled", "start": 403759, "end": 404263}, {"filename": "/compiled/reanim/Tanglekelp.reanim.compiled", "start": 404263, "end": 408035}, {"filename": "/compiled/reanim/TextFadeOn.reanim.compiled", "start": 408035, "end": 408490}, {"filename": "/compiled/reanim/ThreePeater.reanim.compiled", "start": 408490, "end": 419601}, {"filename": "/compiled/reanim/Torchwood.reanim.compiled", "start": 419601, "end": 421141}, {"filename": "/compiled/reanim/TreeFood.reanim.compiled", "start": 421141, "end": 421676}, {"filename": "/compiled/reanim/TreeOfWisdom.reanim.compiled", "start": 421676, "end": 441212}, {"filename": "/compiled/reanim/TreeOfWisdomClouds.reanim.compiled", "start": 441212, "end": 449789}, {"filename": "/compiled/reanim/TwinSunFlower.reanim.compiled", "start": 449789, "end": 455071}, {"filename": "/compiled/reanim/Umbrellaleaf.reanim.compiled", "start": 455071, "end": 458201}, {"filename": "/compiled/reanim/Wallnut.reanim.compiled", "start": 458201, "end": 459134}, {"filename": "/compiled/reanim/WinterMelon.reanim.compiled", "start": 459134, "end": 467221}, {"filename": "/compiled/reanim/Z.reanim.compiled", "start": 467221, "end": 467643}, {"filename": "/compiled/reanim/ZenGarden_bugspray.reanim.compiled", "start": 467643, "end": 468304}, {"filename": "/compiled/reanim/ZenGarden_fertilizer.reanim.compiled", "start": 468304, "end": 468808}, {"filename": "/compiled/reanim/ZenGarden_phonograph.reanim.compiled", "start": 468808, "end": 469789}, {"filename": "/compiled/reanim/ZenGarden_sprout.reanim.compiled", "start": 469789, "end": 473104}, {"filename": "/compiled/reanim/ZenGarden_wateringcan.reanim.compiled", "start": 473104, "end": 474043}, {"filename": "/compiled/reanim/Zombie.reanim.compiled", "start": 474043, "end": 566645}, {"filename": "/compiled/reanim/ZombieOld.reanim.compiled", "start": 566645, "end": 653529}, {"filename": "/compiled/reanim/Zombie_Boss_driver.reanim.compiled", "start": 653529, "end": 671074}, {"filename": "/compiled/reanim/Zombie_Credits_Conehead.reanim.compiled", "start": 671074, "end": 676296}, {"filename": "/compiled/reanim/Zombie_Credits_Screendoor.reanim.compiled", "start": 676296, "end": 681123}, {"filename": "/compiled/reanim/Zombie_FlagPole.reanim.compiled", "start": 681123, "end": 681537}, {"filename": "/compiled/reanim/Zombie_backup.reanim.compiled", "start": 681537, "end": 693641}, {"filename": "/compiled/reanim/Zombie_balloon.reanim.compiled", "start": 693641, "end": 721485}, {"filename": "/compiled/reanim/Zombie_bobsled.reanim.compiled", "start": 721485, "end": 751205}, {"filename": "/compiled/reanim/Zombie_boss.reanim.compiled", "start": 751205, "end": 869770}, {"filename": "/compiled/reanim/Zombie_boss_fireball.reanim.compiled", "start": 869770, "end": 872829}, {"filename": "/compiled/reanim/Zombie_boss_iceball.reanim.compiled", "start": 872829, "end": 878655}, {"filename": "/compiled/reanim/Zombie_bungi.reanim.compiled", "start": 878655, "end": 888503}, {"filename": "/compiled/reanim/Zombie_catapult.reanim.compiled", "start": 888503, "end": 904993}, {"filename": "/compiled/reanim/Zombie_charred.reanim.compiled", "start": 904993, "end": 906784}, {"filename": "/compiled/reanim/Zombie_charred_catapult.reanim.compiled", "start": 906784, "end": 908349}, {"filename": "/compiled/reanim/Zombie_charred_digger.reanim.compiled", "start": 908349, "end": 910146}, {"filename": "/compiled/reanim/Zombie_charred_gargantuar.reanim.compiled", "start": 910146, "end": 911670}, {"filename": "/compiled/reanim/Zombie_charred_imp.reanim.compiled", "start": 911670, "end": 912926}, {"filename": "/compiled/reanim/Zombie_charred_zamboni.reanim.compiled", "start": 912926, "end": 914655}, {"filename": "/compiled/reanim/Zombie_credits_dance.reanim.compiled", "start": 914655, "end": 1001061}, {"filename": "/compiled/reanim/Zombie_digger.reanim.compiled", "start": 1001061, "end": 1031388}, {"filename": "/compiled/reanim/Zombie_disco.reanim.compiled", "start": 1031388, "end": 1055592}, {"filename": "/compiled/reanim/Zombie_dolphinrider.reanim.compiled", "start": 1055592, "end": 1098752}, {"filename": "/compiled/reanim/Zombie_football.reanim.compiled", "start": 1098752, "end": 1116159}, {"filename": "/compiled/reanim/Zombie_gargantuar.reanim.compiled", "start": 1116159, "end": 1172544}, {"filename": "/compiled/reanim/Zombie_hand.reanim.compiled", "start": 1172544, "end": 1178416}, {"filename": "/compiled/reanim/Zombie_imp.reanim.compiled", "start": 1178416, "end": 1195098}, {"filename": "/compiled/reanim/Zombie_jackbox.reanim.compiled", "start": 1195098, "end": 1210036}, {"filename": "/compiled/reanim/Zombie_ladder.reanim.compiled", "start": 1210036, "end": 1243300}, {"filename": "/compiled/reanim/Zombie_paper.reanim.compiled", "start": 1243300, "end": 1272698}, {"filename": "/compiled/reanim/Zombie_pogo.reanim.compiled", "start": 1272698, "end": 1301087}, {"filename": "/compiled/reanim/Zombie_polevaulter.reanim.compiled", "start": 1301087, "end": 1339549}, {"filename": "/compiled/reanim/Zombie_snorkle.reanim.compiled", "start": 1339549, "end": 1373629}, {"filename": "/compiled/reanim/Zombie_surprise.reanim.compiled", "start": 1373629, "end": 1373879}, {"filename": "/compiled/reanim/Zombie_yeti.reanim.compiled", "start": 1373879, "end": 1389074}, {"filename": "/compiled/reanim/Zombie_zamboni.reanim.compiled", "start": 1389074, "end": 1400519}, {"filename": "/compiled/reanim/ZombiesWon.reanim.compiled", "start": 1400519, "end": 1401023}, {"filename": "/compiled/reanim/fire.reanim.compiled", "start": 1401023, "end": 1401400}, {"filename": "/compiled/reanim/splash.reanim.compiled", "start": 1401400, "end": 1403032}, {"filename": "/data/BrianneTod12.txt", "start": 1403032, "end": 1410024}, {"filename": "/data/BrianneTod16.txt", "start": 1410024, "end": 1417016}, {"filename": "/data/BrianneTod32.txt", "start": 1417016, "end": 1424497}, {"filename": "/data/BrianneTod32Black.txt", "start": 1424497, "end": 1431490}, {"filename": "/data/ContinuumBold14.txt", "start": 1431490, "end": 1435657}, {"filename": "/data/ContinuumBold14outback.txt", "start": 1435657, "end": 1439831}, {"filename": "/data/DwarvenTodcraft12.png", "start": 1439831, "end": 1459165}, {"filename": "/data/DwarvenTodcraft12.txt", "start": 1459165, "end": 1466709}, {"filename": "/data/DwarvenTodcraft15.png", "start": 1466709, "end": 1482611}, {"filename": "/data/DwarvenTodcraft15.txt", "start": 1482611, "end": 1490067}, {"filename": "/data/DwarvenTodcraft18.png", "start": 1490067, "end": 1524368}, {"filename": "/data/DwarvenTodcraft18.txt", "start": 1524368, "end": 1531845}, {"filename": "/data/DwarvenTodcraft18BrightGreenInset.png", "start": 1531845, "end": 1583948}, {"filename": "/data/DwarvenTodcraft18BrightGreenInset.txt", "start": 1583948, "end": 1591441}, {"filename": "/data/DwarvenTodcraft18GreenInset.png", "start": 1591441, "end": 1642733}, {"filename": "/data/DwarvenTodcraft18GreenInset.txt", "start": 1642733, "end": 1650220}, {"filename": "/data/DwarvenTodcraft18Yellow.png", "start": 1650220, "end": 1663481}, {"filename": "/data/DwarvenTodcraft18Yellow.txt", "start": 1663481, "end": 1670964}, {"filename": "/data/DwarvenTodcraft24.png", "start": 1670964, "end": 1696410}, {"filename": "/data/DwarvenTodcraft24.txt", "start": 1696410, "end": 1703897}, {"filename": "/data/DwarvenTodcraft36BrightGreenInset.png", "start": 1703897, "end": 1839121}, {"filename": "/data/DwarvenTodcraft36BrightGreenInset.txt", "start": 1839121, "end": 1846635}, {"filename": "/data/DwarvenTodcraft36GreenInset.png", "start": 1846635, "end": 1977696}, {"filename": "/data/DwarvenTodcraft36GreenInset.txt", "start": 1977696, "end": 1985204}, {"filename": "/data/HouseofTerror16.txt", "start": 1985204, "end": 1992727}, {"filename": "/data/HouseofTerror16Outline.png", "start": 1992727, "end": 2000901}, {"filename": "/data/HouseofTerror20.txt", "start": 2000901, "end": 2008349}, {"filename": "/data/HouseofTerror20Outline.png", "start": 2008349, "end": 2021008}, {"filename": "/data/HouseofTerror28.png", "start": 2021008, "end": 2046944}, {"filename": "/data/HouseofTerror28.txt", "start": 2046944, "end": 2053940}, {"filename": "/data/Pico129.txt", "start": 2053940, "end": 2060925}, {"filename": "/data/Pix118Bold.txt", "start": 2060925, "end": 2067912}, {"filename": "/data/_BrianneTod12.png", "start": 2067912, "end": 2075694}, {"filename": "/data/_BrianneTod16.png", "start": 2075694, "end": 2086784}, {"filename": "/data/_BrianneTod32.png", "start": 2086784, "end": 2116575}, {"filename": "/data/_BrianneTod32Outline.png", "start": 2116575, "end": 2142746}, {"filename": "/data/_ContinuumBold14.gif", "start": 2142746, "end": 2148631}, {"filename": "/data/_ContinuumBold14outback.gif", "start": 2148631, "end": 2154560}, {"filename": "/data/_HouseofTerror16.png", "start": 2154560, "end": 2161396}, {"filename": "/data/_HouseofTerror20.png", "start": 2161396, "end": 2170525}, {"filename": "/data/_Pico129.png", "start": 2170525, "end": 2171534}, {"filename": "/data/_Pix118Bold.gif", "start": 2171534, "end": 2172456}, {"filename": "/images/Achievements_pedestal.png", "start": 2172456, "end": 2204198}, {"filename": "/images/Achievements_pedestal_press.png", "start": 2204198, "end": 2236134}, {"filename": "/images/Almanac.png", "start": 2236134, "end": 2244324}, {"filename": "/images/Almanac_CloseButton.png", "start": 2244324, "end": 2246446}, {"filename": "/images/Almanac_CloseButtonHighlight.png", "start": 2246446, "end": 2248580}, {"filename": "/images/Almanac_GroundDay.jpg", "start": 2248580, "end": 2258407}, {"filename": "/images/Almanac_GroundIce.jpg", "start": 2258407, "end": 2269004}, {"filename": "/images/Almanac_GroundNight.jpg", "start": 2269004, "end": 2274339}, {"filename": "/images/Almanac_GroundNightPool.jpg", "start": 2274339, "end": 2280765}, {"filename": "/images/Almanac_GroundPool.jpg", "start": 2280765, "end": 2290586}, {"filename": "/images/Almanac_GroundRoof.jpg", "start": 2290586, "end": 2297710}, {"filename": "/images/Almanac_Imitater.png", "start": 2297710, "end": 2298584}, {"filename": "/images/Almanac_IndexBack.jpg", "start": 2298584, "end": 2344455}, {"filename": "/images/Almanac_IndexButton.png", "start": 2344455, "end": 2346703}, {"filename": "/images/Almanac_IndexButtonDisable.png", "start": 2346703, "end": 2348833}, {"filename": "/images/Almanac_IndexButtonHighlight.png", "start": 2348833, "end": 2351020}, {"filename": "/images/Almanac_IndexButtonHighlightDisable.png", "start": 2351020, "end": 2353190}, {"filename": "/images/Almanac_PlantBack.jpg", "start": 2353190, "end": 2435375}, {"filename": "/images/Almanac_PlantBlank.png", "start": 2435375, "end": 2436108}, {"filename": "/images/Almanac_PlantCard.png", "start": 2436108, "end": 2465995}, {"filename": "/images/Almanac_ZombieBack.jpg", "start": 2465995, "end": 2506485}, {"filename": "/images/Almanac_ZombieBlank.png", "start": 2506485, "end": 2506647}, {"filename": "/images/Almanac_ZombieCard.png", "start": 2506647, "end": 2557696}, {"filename": "/images/Almanac_ZombieWindow.png", "start": 2557696, "end": 2560220}, {"filename": "/images/Almanac_ZombieWindow2.png", "start": 2560220, "end": 2565109}, {"filename": "/images/AwardScreen_Back.jpg", "start": 2565109, "end": 2724701}, {"filename": "/images/Background_Greenhouse.jpg", "start": 2724701, "end": 2884557}, {"filename": "/images/Background_MushroomGarden.jpg", "start": 2884557, "end": 3006786}, {"filename": "/images/Background_greenhouse_overlay.jpg", "start": 3006786, "end": 3007729}, {"filename": "/images/Beghouled_Twist_overlay.png", "start": 3007729, "end": 3023821}, {"filename": "/images/BungeeCord.png", "start": 3023821, "end": 3025002}, {"filename": "/images/BungeeTarget.png", "start": 3025002, "end": 3033911}, {"filename": "/images/CarKeys.png", "start": 3033911, "end": 3040166}, {"filename": "/images/Challenge_Background.jpg", "start": 3040166, "end": 3183295}, {"filename": "/images/Challenge_Blank.png", "start": 3183295, "end": 3184589}, {"filename": "/images/Challenge_Thumbnails.jpg", "start": 3184589, "end": 3384579}, {"filename": "/images/Challenge_Window.png", "start": 3384579, "end": 3389618}, {"filename": "/images/Challenge_Window_Highlight.png", "start": 3389618, "end": 3394954}, {"filename": "/images/CobCannon_popcorn.png", "start": 3394954, "end": 3399908}, {"filename": "/images/CobCannon_target.png", "start": 3399908, "end": 3406928}, {"filename": "/images/CobCannon_target_shadow.png", "start": 3406928, "end": 3410796}, {"filename": "/images/ConveyorBelt.png", "start": 3410796, "end": 3413624}, {"filename": "/images/ConveyorBelt_backdrop.png", "start": 3413624, "end": 3419525}, {"filename": "/images/CreditsBG.png", "start": 3419525, "end": 3880976}, {"filename": "/images/Credits_BigBrain.jpg", "start": 3880976, "end": 3899647}, {"filename": "/images/Credits_BigBrain_.png", "start": 3899647, "end": 3904743}, {"filename": "/images/Credits_PlayButton.png", "start": 3904743, "end": 3912134}, {"filename": "/images/Credits_ZombieNote.png", "start": 3912134, "end": 3932899}, {"filename": "/images/Credits_ZombieNoteBlack.png", "start": 3932899, "end": 3933015}, {"filename": "/images/Fertilizer.png", "start": 3933015, "end": 3941644}, {"filename": "/images/FlagMeter.png", "start": 3941644, "end": 3942906}, {"filename": "/images/FlagMeterLevelProgress.png", "start": 3942906, "end": 3943299}, {"filename": "/images/FlagMeterParts.png", "start": 3943299, "end": 3945714}, {"filename": "/images/ImitaterSeed.png", "start": 3945714, "end": 3949864}, {"filename": "/images/ImitaterSeedDisabled.png", "start": 3949864, "end": 3952647}, {"filename": "/images/LoadBar_dirt.png", "start": 3952647, "end": 3977263}, {"filename": "/images/LoadBar_grass.png", "start": 3977263, "end": 3991527}, {"filename": "/images/Melonpult_particles.png", "start": 3991527, "end": 4004278}, {"filename": "/images/MiniGame_trophy.png", "start": 4004278, "end": 4008171}, {"filename": "/images/Night_grave_graphic.png", "start": 4008171, "end": 4020436}, {"filename": "/images/Phonograph.png", "start": 4020436, "end": 4026486}, {"filename": "/images/PopCap_Logo.jpg", "start": 4026486, "end": 4048878}, {"filename": "/images/Present.png", "start": 4048878, "end": 4057632}, {"filename": "/images/PresentOpen.png", "start": 4057632, "end": 4071815}, {"filename": "/images/ProjectileCactus.png", "start": 4071815, "end": 4072800}, {"filename": "/images/ProjectilePea.png", "start": 4072800, "end": 4074171}, {"filename": "/images/ProjectileSnowPea.png", "start": 4074171, "end": 4075950}, {"filename": "/images/Projectile_star.png", "start": 4075950, "end": 4077758}, {"filename": "/images/PvZ_Logo.jpg", "start": 4077758, "end": 4104918}, {"filename": "/images/PvZ_Logo_.png", "start": 4104918, "end": 4117837}, {"filename": "/images/RockSmall.png", "start": 4117837, "end": 4121659}, {"filename": "/images/Scary_Pot.png", "start": 4121659, "end": 4196408}, {"filename": "/images/SeedBank.png", "start": 4196408, "end": 4209018}, {"filename": "/images/SeedChooser_Background.png", "start": 4209018, "end": 4223928}, {"filename": "/images/SeedChooser_Button.png", "start": 4223928, "end": 4225438}, {"filename": "/images/SeedChooser_Button2.png", "start": 4225438, "end": 4228187}, {"filename": "/images/SeedChooser_Button2_Glow.png", "start": 4228187, "end": 4229962}, {"filename": "/images/SeedChooser_Button_Disabled.png", "start": 4229962, "end": 4231321}, {"filename": "/images/SeedChooser_Button_Glow.png", "start": 4231321, "end": 4234544}, {"filename": "/images/SeedChooser_ImitaterAddOn.png", "start": 4234544, "end": 4236314}, {"filename": "/images/SeedPacketSilhouette.png", "start": 4236314, "end": 4236539}, {"filename": "/images/SeedPacket_Larger.png", "start": 4236539, "end": 4253215}, {"filename": "/images/SelectorScreen_Almanac.png", "start": 4253215, "end": 4265932}, {"filename": "/images/SelectorScreen_AlmanacHighlight.png", "start": 4265932, "end": 4279125}, {"filename": "/images/SelectorScreen_Help1.png", "start": 4279125, "end": 4281231}, {"filename": "/images/SelectorScreen_Help2.png", "start": 4281231, "end": 4283252}, {"filename": "/images/SelectorScreen_LevelNumbers.png", "start": 4283252, "end": 4283898}, {"filename": "/images/SelectorScreen_Options1.png", "start": 4283898, "end": 4288353}, {"filename": "/images/SelectorScreen_Options2.png", "start": 4288353, "end": 4292603}, {"filename": "/images/SelectorScreen_Quit1.png", "start": 4292603, "end": 4294951}, {"filename": "/images/SelectorScreen_Quit2.png", "start": 4294951, "end": 4297181}, {"filename": "/images/SelectorScreen_Store.png", "start": 4297181, "end": 4308115}, {"filename": "/images/SelectorScreen_StoreHighlight.png", "start": 4308115, "end": 4319492}, {"filename": "/images/SelectorScreen_ZenGarden.png", "start": 4319492, "end": 4346827}, {"filename": "/images/SelectorScreen_ZenGardenHighlight.png", "start": 4346827, "end": 4374681}, {"filename": "/images/Shovel.png", "start": 4374681, "end": 4378882}, {"filename": "/images/ShovelBank.png", "start": 4378882, "end": 4383471}, {"filename": "/images/Shovel_hi_res.png", "start": 4383471, "end": 4396433}, {"filename": "/images/SlotMachine_Overlay.png", "start": 4396433, "end": 4422114}, {"filename": "/images/Store_AquariumGardenIcon.png", "start": 4422114, "end": 4428927}, {"filename": "/images/Store_Background.jpg", "start": 4428927, "end": 4577946}, {"filename": "/images/Store_BackgroundNight.jpg", "start": 4577946, "end": 4611127}, {"filename": "/images/Store_Car.jpg", "start": 4611127, "end": 4645862}, {"filename": "/images/Store_CarClosed.jpg", "start": 4645862, "end": 4670722}, {"filename": "/images/Store_CarClosed_.png", "start": 4670722, "end": 4685535}, {"filename": "/images/Store_CarClosed_night.png", "start": 4685535, "end": 4704930}, {"filename": "/images/Store_Car_.png", "start": 4704930, "end": 4722077}, {"filename": "/images/Store_Car_night.png", "start": 4722077, "end": 4729735}, {"filename": "/images/Store_FirstAidWallnutIcon.png", "start": 4729735, "end": 4736498}, {"filename": "/images/Store_HatchbackOpen.png", "start": 4736498, "end": 4762888}, {"filename": "/images/Store_MainMenuButton.png", "start": 4762888, "end": 4767980}, {"filename": "/images/Store_MainMenuButtonDown.png", "start": 4767980, "end": 4772994}, {"filename": "/images/Store_MainMenuButtonHighlight.png", "start": 4772994, "end": 4777980}, {"filename": "/images/Store_MushroomGardenIcon.png", "start": 4777980, "end": 4786771}, {"filename": "/images/Store_NextButton.png", "start": 4786771, "end": 4801935}, {"filename": "/images/Store_NextButtonDisabled.png", "start": 4801935, "end": 4815281}, {"filename": "/images/Store_NextButtonHighlight.png", "start": 4815281, "end": 4828878}, {"filename": "/images/Store_PacketUpgrade.png", "start": 4828878, "end": 4836539}, {"filename": "/images/Store_PrevButton.png", "start": 4836539, "end": 4847235}, {"filename": "/images/Store_PrevButtonDisabled.png", "start": 4847235, "end": 4855542}, {"filename": "/images/Store_PrevButtonHighlight.png", "start": 4855542, "end": 4865977}, {"filename": "/images/Store_PriceTag.png", "start": 4865977, "end": 4866824}, {"filename": "/images/Store_PvZIcon.png", "start": 4866824, "end": 4880647}, {"filename": "/images/Store_Sign.png", "start": 4880647, "end": 4957426}, {"filename": "/images/Store_SpeechBubble.png", "start": 4957426, "end": 4958951}, {"filename": "/images/Store_SpeechBubble2.png", "start": 4958951, "end": 4960477}, {"filename": "/images/Store_TreeOfWisdomIcon.png", "start": 4960477, "end": 4966897}, {"filename": "/images/SunBank.png", "start": 4966897, "end": 4976744}, {"filename": "/images/Sunflower_trophy.png", "start": 4976744, "end": 5084081}, {"filename": "/images/Survival_Thumbnails.jpg", "start": 5084081, "end": 5204128}, {"filename": "/images/Taco.png", "start": 5204128, "end": 5212208}, {"filename": "/images/Tombstone_mounds.png", "start": 5212208, "end": 5284660}, {"filename": "/images/Tombstones.jpg", "start": 5284660, "end": 5328923}, {"filename": "/images/Tombstones_.png", "start": 5328923, "end": 5346249}, {"filename": "/images/TreeFood.png", "start": 5346249, "end": 5357535}, {"filename": "/images/Wallnut_bowlingstripe.png", "start": 5357535, "end": 5382911}, {"filename": "/images/WateringCan.png", "start": 5382911, "end": 5390461}, {"filename": "/images/WateringCanGold.png", "start": 5390461, "end": 5398026}, {"filename": "/images/WinterMelon_particles.png", "start": 5398026, "end": 5410921}, {"filename": "/images/Zen_GardenGlove.png", "start": 5410921, "end": 5417216}, {"filename": "/images/Zen_GoldToolReticle.png", "start": 5417216, "end": 5445996}, {"filename": "/images/Zen_GoldToolReticle_.png", "start": 5445996, "end": 5454480}, {"filename": "/images/Zen_MoneySign.png", "start": 5454480, "end": 5459777}, {"filename": "/images/Zen_NextGarden.png", "start": 5459777, "end": 5463741}, {"filename": "/images/Zen_WheelBarrow.png", "start": 5463741, "end": 5471448}, {"filename": "/images/ZombieFinalNoteBlack.png", "start": 5471448, "end": 5471564}, {"filename": "/images/ZombieNote.jpg", "start": 5471564, "end": 5482323}, {"filename": "/images/ZombieNote1.png", "start": 5482323, "end": 5497624}, {"filename": "/images/ZombieNote2.png", "start": 5497624, "end": 5516354}, {"filename": "/images/ZombieNote3.png", "start": 5516354, "end": 5539619}, {"filename": "/images/ZombieNote4.png", "start": 5539619, "end": 5561975}, {"filename": "/images/ZombieNoteBlack1.png", "start": 5561975, "end": 5562091}, {"filename": "/images/ZombieNoteBlack2.png", "start": 5562091, "end": 5562208}, {"filename": "/images/ZombieNoteBlack3.png", "start": 5562208, "end": 5562328}, {"filename": "/images/ZombieNoteBlack4.png", "start": 5562328, "end": 5562448}, {"filename": "/images/ZombieNoteHelp.png", "start": 5562448, "end": 5582838}, {"filename": "/images/ZombieNoteHelpBlack.png", "start": 5582838, "end": 5582954}, {"filename": "/images/ZombieNoteSmall.png", "start": 5582954, "end": 5587981}, {"filename": "/images/ZombieNote_.png", "start": 5587981, "end": 5597435}, {"filename": "/images/Zombie_bobsled1.png", "start": 5597435, "end": 5628031}, {"filename": "/images/Zombie_bobsled2.png", "start": 5628031, "end": 5662753}, {"filename": "/images/Zombie_bobsled3.png", "start": 5662753, "end": 5697920}, {"filename": "/images/Zombie_bobsled4.png", "start": 5697920, "end": 5742201}, {"filename": "/images/Zombie_bobsled_inside.png", "start": 5742201, "end": 5748386}, {"filename": "/images/Zombie_digger_dirt.png", "start": 5748386, "end": 5749420}, {"filename": "/images/Zombiefinalnote.png", "start": 5749420, "end": 5765438}, {"filename": "/images/acheesements_back_highlight.png", "start": 5765438, "end": 5774341}, {"filename": "/images/acheesements_china.png", "start": 5774341, "end": 5981599}, {"filename": "/images/acheesements_hole_tile.png", "start": 5981599, "end": 6187881}, {"filename": "/images/acheesements_icons.png", "start": 6187881, "end": 6398437}, {"filename": "/images/acheesements_more_button.png", "start": 6398437, "end": 6401868}, {"filename": "/images/acheesements_more_button_highlight.png", "start": 6401868, "end": 6405717}, {"filename": "/images/acheesements_more_rock.png", "start": 6405717, "end": 6418532}, {"filename": "/images/acheesements_top_button.png", "start": 6418532, "end": 6421210}, {"filename": "/images/acheesements_top_button_highlight.png", "start": 6421210, "end": 6424171}, {"filename": "/images/achievementEasterEggs/acheesements_bejeweled.png", "start": 6424171, "end": 6528446}, {"filename": "/images/achievementEasterEggs/acheesements_bookworm.png", "start": 6528446, "end": 6587011}, {"filename": "/images/achievementEasterEggs/acheesements_chuzzle.png", "start": 6587011, "end": 6668341}, {"filename": "/images/achievementEasterEggs/acheesements_peggle.png", "start": 6668341, "end": 6761478}, {"filename": "/images/achievementEasterEggs/acheesements_pipe.png", "start": 6761478, "end": 6877200}, {"filename": "/images/achievementEasterEggs/acheesements_zuma.png", "start": 6877200, "end": 7026364}, {"filename": "/images/aquarium1.jpg", "start": 7026364, "end": 7156491}, {"filename": "/images/background1.jpg", "start": 7156491, "end": 7328398}, {"filename": "/images/background1_gameover_interior_overlay.png", "start": 7328398, "end": 7343802}, {"filename": "/images/background1_gameover_mask.png", "start": 7343802, "end": 7366611}, {"filename": "/images/background1unsodded.jpg", "start": 7366611, "end": 7480903}, {"filename": "/images/background2.jpg", "start": 7480903, "end": 7594581}, {"filename": "/images/background2_gameover_interior_overlay.png", "start": 7594581, "end": 7634851}, {"filename": "/images/background2_gameover_mask.png", "start": 7634851, "end": 7654642}, {"filename": "/images/background3.jpg", "start": 7654642, "end": 7862422}, {"filename": "/images/background3_gameover_interior_overlay.png", "start": 7862422, "end": 7874375}, {"filename": "/images/background3_gameover_mask.png", "start": 7874375, "end": 7884204}, {"filename": "/images/background4.jpg", "start": 7884204, "end": 8083467}, {"filename": "/images/background4_gameover_interior_overlay.png", "start": 8083467, "end": 8095373}, {"filename": "/images/background4_gameover_mask.png", "start": 8095373, "end": 8134857}, {"filename": "/images/background5.jpg", "start": 8134857, "end": 8304393}, {"filename": "/images/background5_gameover_mask.png", "start": 8304393, "end": 8338826}, {"filename": "/images/background6_gameover_mask.png", "start": 8338826, "end": 8369407}, {"filename": "/images/background6boss.jpg", "start": 8369407, "end": 8557763}, {"filename": "/images/blank_.gif", "start": 8557763, "end": 8557860}, {"filename": "/images/brain.png", "start": 8557860, "end": 8559964}, {"filename": "/images/bug_spray.png", "start": 8559964, "end": 8564868}, {"filename": "/images/button_down_left.png", "start": 8564868, "end": 8566734}, {"filename": "/images/button_down_middle.png", "start": 8566734, "end": 8568061}, {"filename": "/images/button_down_right.png", "start": 8568061, "end": 8569779}, {"filename": "/images/button_down_small.png", "start": 8569779, "end": 8572824}, {"filename": "/images/button_left.png", "start": 8572824, "end": 8574720}, {"filename": "/images/button_middle.png", "start": 8574720, "end": 8576062}, {"filename": "/images/button_right.png", "start": 8576062, "end": 8577772}, {"filename": "/images/button_small.png", "start": 8577772, "end": 8580891}, {"filename": "/images/button_speed.png", "start": 8580891, "end": 8584903}, {"filename": "/images/button_speed_hightlight.png", "start": 8584903, "end": 8589610}, {"filename": "/images/challenge_sliderslot.png", "start": 8589610, "end": 8591649}, {"filename": "/images/chocolate.png", "start": 8591649, "end": 8598342}, {"filename": "/images/coinbank.png", "start": 8598342, "end": 8601741}, {"filename": "/images/crater.png", "start": 8601741, "end": 8621995}, {"filename": "/images/crater_fading.png", "start": 8621995, "end": 8640264}, {"filename": "/images/crater_roof_center.png", "start": 8640264, "end": 8653705}, {"filename": "/images/crater_roof_left.png", "start": 8653705, "end": 8673027}, {"filename": "/images/crater_water_day.png", "start": 8673027, "end": 8683085}, {"filename": "/images/crater_water_night.png", "start": 8683085, "end": 8692362}, {"filename": "/images/cursor_pointer.png", "start": 8692362, "end": 8694866}, {"filename": "/images/dialog_bigbottomleft.png", "start": 8694866, "end": 8701209}, {"filename": "/images/dialog_bigbottommiddle.png", "start": 8701209, "end": 8704416}, {"filename": "/images/dialog_bigbottomright.png", "start": 8704416, "end": 8711782}, {"filename": "/images/dialog_bottomleft.png", "start": 8711782, "end": 8717825}, {"filename": "/images/dialog_bottommiddle.png", "start": 8717825, "end": 8720952}, {"filename": "/images/dialog_bottomright.png", "start": 8720952, "end": 8727332}, {"filename": "/images/dialog_centerleft.png", "start": 8727332, "end": 8729291}, {"filename": "/images/dialog_centermiddle.png", "start": 8729291, "end": 8729658}, {"filename": "/images/dialog_centerright.png", "start": 8729658, "end": 8731806}, {"filename": "/images/dialog_header.png", "start": 8731806, "end": 8744027}, {"filename": "/images/dialog_topleft.png", "start": 8744027, "end": 8749731}, {"filename": "/images/dialog_topmiddle.png", "start": 8749731, "end": 8752491}, {"filename": "/images/dialog_topright.png", "start": 8752491, "end": 8758875}, {"filename": "/images/dirtbig.png", "start": 8758875, "end": 8773113}, {"filename": "/images/dirtsmall.png", "start": 8773113, "end": 8781064}, {"filename": "/images/editbox.gif", "start": 8781064, "end": 8781389}, {"filename": "/images/editbox_.gif", "start": 8781389, "end": 8781770}, {"filename": "/images/fog.jpg", "start": 8781770, "end": 8813016}, {"filename": "/images/fog_.jpg", "start": 8813016, "end": 8853084}, {"filename": "/images/fog_software.png", "start": 8853084, "end": 8886560}, {"filename": "/images/ice.png", "start": 8886560, "end": 8894645}, {"filename": "/images/ice_cap.png", "start": 8894645, "end": 8896966}, {"filename": "/images/ice_sparkles.png", "start": 8896966, "end": 8898241}, {"filename": "/images/icesparkle.png", "start": 8898241, "end": 8898388}, {"filename": "/images/icetrap.png", "start": 8898388, "end": 8902626}, {"filename": "/images/icetrap2.png", "start": 8902626, "end": 8904006}, {"filename": "/images/icetrap_particles.png", "start": 8904006, "end": 8905912}, {"filename": "/images/icon_poolcleaner.png", "start": 8905912, "end": 8910949}, {"filename": "/images/icon_rake.png", "start": 8910949, "end": 8913866}, {"filename": "/images/icon_roofcleaner.png", "start": 8913866, "end": 8919039}, {"filename": "/images/lock.png", "start": 8919039, "end": 8925731}, {"filename": "/images/lock_open.png", "start": 8925731, "end": 8932645}, {"filename": "/images/moneybag.png", "start": 8932645, "end": 8944080}, {"filename": "/images/moneybag_hi_res.png", "start": 8944080, "end": 8980507}, {"filename": "/images/options_backtogamebutton0.png", "start": 8980507, "end": 9013868}, {"filename": "/images/options_backtogamebutton2.png", "start": 9013868, "end": 9046307}, {"filename": "/images/options_checkbox0.png", "start": 9046307, "end": 9048812}, {"filename": "/images/options_checkbox1.png", "start": 9048812, "end": 9051774}, {"filename": "/images/options_menuback.jpg", "start": 9051774, "end": 9067467}, {"filename": "/images/options_menuback_.png", "start": 9067467, "end": 9078486}, {"filename": "/images/options_sliderknob2.png", "start": 9078486, "end": 9079995}, {"filename": "/images/options_sliderknob_plant.png", "start": 9079995, "end": 9081346}, {"filename": "/images/options_sliderslot.png", "start": 9081346, "end": 9082802}, {"filename": "/images/options_sliderslot_plant.png", "start": 9082802, "end": 9083195}, {"filename": "/images/packet_plants.png", "start": 9083195, "end": 9117080}, {"filename": "/images/pea_shadows.png", "start": 9117080, "end": 9117356}, {"filename": "/images/plantshadow.png", "start": 9117356, "end": 9118275}, {"filename": "/images/plantshadow2.png", "start": 9118275, "end": 9118985}, {"filename": "/images/plantspeechbubble.png", "start": 9118985, "end": 9120155}, {"filename": "/images/pool.jpg", "start": 9120155, "end": 9160513}, {"filename": "/images/pool_base.jpg", "start": 9160513, "end": 9185967}, {"filename": "/images/pool_base_.png", "start": 9185967, "end": 9189444}, {"filename": "/images/pool_base_night.jpg", "start": 9189444, "end": 9199048}, {"filename": "/images/pool_caustic_effect.jpg", "start": 9199048, "end": 9210288}, {"filename": "/images/pool_night.jpg", "start": 9210288, "end": 9237424}, {"filename": "/images/pool_shading.jpg", "start": 9237424, "end": 9243043}, {"filename": "/images/pool_shading_.jpg", "start": 9243043, "end": 9251413}, {"filename": "/images/pool_shading_night.jpg", "start": 9251413, "end": 9256622}, {"filename": "/images/quickplay/leftButton.png", "start": 9256622, "end": 9260917}, {"filename": "/images/quickplay/leftButton_Highlight.png", "start": 9260917, "end": 9265144}, {"filename": "/images/quickplay/level_widget.png", "start": 9265144, "end": 9330215}, {"filename": "/images/quickplay/quickplay_main_bg.png", "start": 9330215, "end": 9867445}, {"filename": "/images/quickplay/quickplay_mainmenuback_highlight.png", "start": 9867445, "end": 9891628}, {"filename": "/images/quickplay/quickplay_sign.png", "start": 9891628, "end": 9917403}, {"filename": "/images/quickplay/quickplay_sign_highlight.png", "start": 9917403, "end": 9943655}, {"filename": "/images/quickplay/rightButton.png", "start": 9943655, "end": 9947958}, {"filename": "/images/quickplay/rightButton_Highlight.png", "start": 9947958, "end": 9952168}, {"filename": "/images/seeds.png", "start": 9952168, "end": 10008696}, {"filename": "/images/selectorscreen_achievements_bg.png", "start": 10008696, "end": 10238833}, {"filename": "/images/sod1row.jpg", "start": 10238833, "end": 10265868}, {"filename": "/images/sod1row_.png", "start": 10265868, "end": 10272595}, {"filename": "/images/sod3row.jpg", "start": 10272595, "end": 10336638}, {"filename": "/images/sod3row_.png", "start": 10336638, "end": 10345248}, {"filename": "/images/spotlight.png", "start": 10345248, "end": 10346719}, {"filename": "/images/spotlight2.png", "start": 10346719, "end": 10347420}, {"filename": "/images/squirrel.png", "start": 10347420, "end": 10352633}, {"filename": "/images/titlescreen.jpg", "start": 10352633, "end": 10479892}, {"filename": "/images/trophy.png", "start": 10479892, "end": 10488426}, {"filename": "/images/trophy_hi_res.png", "start": 10488426, "end": 10514838}, {"filename": "/images/waterdrop.png", "start": 10514838, "end": 10515939}, {"filename": "/images/waterparticle.png", "start": 10515939, "end": 10516722}, {"filename": "/images/wavecenter.gif", "start": 10516722, "end": 10521088}, {"filename": "/images/waveside.gif", "start": 10521088, "end": 10525593}, {"filename": "/images/whitewater.png", "start": 10525593, "end": 10528437}, {"filename": "/images/whitewater_shadow.png", "start": 10528437, "end": 10531290}, {"filename": "/images/zen_need_icons.png", "start": 10531290, "end": 10536276}, {"filename": "/images/zenshopbutton.png", "start": 10536276, "end": 10544170}, {"filename": "/images/zenshopbutton_highlight.png", "start": 10544170, "end": 10552062}, {"filename": "/particles/AwardGlow.png", "start": 10552062, "end": 10553720}, {"filename": "/particles/AwardPickupGlow.png", "start": 10553720, "end": 10558147}, {"filename": "/particles/AwardRays.png", "start": 10558147, "end": 10567843}, {"filename": "/particles/AwardRays1.png", "start": 10567843, "end": 10577494}, {"filename": "/particles/AwardRays2.png", "start": 10577494, "end": 10584022}, {"filename": "/particles/AwardRays_star.png", "start": 10584022, "end": 10588259}, {"filename": "/particles/BlastMark.png", "start": 10588259, "end": 10628931}, {"filename": "/particles/BossExplosion1.png", "start": 10628931, "end": 10637299}, {"filename": "/particles/BossExplosion2.png", "start": 10637299, "end": 10651388}, {"filename": "/particles/BossExplosion3.png", "start": 10651388, "end": 10660818}, {"filename": "/particles/Daisy.png", "start": 10660818, "end": 10664453}, {"filename": "/particles/Diamond_Shine.png", "start": 10664453, "end": 10668064}, {"filename": "/particles/Doom.png", "start": 10668064, "end": 10671174}, {"filename": "/particles/DoomShroom_Explosion_Base.png", "start": 10671174, "end": 10720633}, {"filename": "/particles/DoomShroom_Explosion_Stem.png", "start": 10720633, "end": 10752308}, {"filename": "/particles/DoomShroom_Explosion_Top.png", "start": 10752308, "end": 10777242}, {"filename": "/particles/DownArrow.png", "start": 10777242, "end": 10777702}, {"filename": "/particles/Dust_puffs.png", "start": 10777702, "end": 10779318}, {"filename": "/particles/ExplosionCloud.png", "start": 10779318, "end": 10782116}, {"filename": "/particles/ExplosionPowie.png", "start": 10782116, "end": 10785569}, {"filename": "/particles/ExplosionSpudow.png", "start": 10785569, "end": 10790347}, {"filename": "/particles/Glow_particle2.png", "start": 10790347, "end": 10790527}, {"filename": "/particles/IceTrail.png", "start": 10790527, "end": 10791711}, {"filename": "/particles/ImitaterClouds.png", "start": 10791711, "end": 10827357}, {"filename": "/particles/ImitaterPuffs.png", "start": 10827357, "end": 10847559}, {"filename": "/particles/LanternShine.png", "start": 10847559, "end": 10877531}, {"filename": "/particles/MindControl.png", "start": 10877531, "end": 10878207}, {"filename": "/particles/Pea_particles.png", "start": 10878207, "end": 10878895}, {"filename": "/particles/Pinata.png", "start": 10878895, "end": 10884292}, {"filename": "/particles/PoolSparkly.png", "start": 10884292, "end": 10885112}, {"filename": "/particles/PotatoMineFlash.png", "start": 10885112, "end": 10885897}, {"filename": "/particles/PotatoMine_particles.png", "start": 10885897, "end": 10890039}, {"filename": "/particles/Pow.png", "start": 10890039, "end": 10903963}, {"filename": "/particles/PuffShroom_puff1.png", "start": 10903963, "end": 10905195}, {"filename": "/particles/PuffShroom_puff2.png", "start": 10905195, "end": 10906269}, {"filename": "/particles/Rain.png", "start": 10906269, "end": 10908025}, {"filename": "/particles/SeedPacketFlash.png", "start": 10908025, "end": 10909239}, {"filename": "/particles/SeedPacketGlow.png", "start": 10909239, "end": 10920822}, {"filename": "/particles/SnowFlakes.png", "start": 10920822, "end": 10922452}, {"filename": "/particles/SnowPea_particles.png", "start": 10922452, "end": 10922989}, {"filename": "/particles/SnowPea_puff.png", "start": 10922989, "end": 10932804}, {"filename": "/particles/SnowPea_splats.png", "start": 10932804, "end": 10935267}, {"filename": "/particles/Sproing.png", "start": 10935267, "end": 10946270}, {"filename": "/particles/Star40.png", "start": 10946270, "end": 10947218}, {"filename": "/particles/Star_particles.png", "start": 10947218, "end": 10947903}, {"filename": "/particles/Star_splats.png", "start": 10947903, "end": 10951991}, {"filename": "/particles/WallnutParticlesLarge.png", "start": 10951991, "end": 10954413}, {"filename": "/particles/WallnutParticlesSmall.png", "start": 10954413, "end": 10954912}, {"filename": "/particles/WhiteEllipse.png", "start": 10954912, "end": 10955240}, {"filename": "/particles/WhitePixel.png", "start": 10955240, "end": 10955330}, {"filename": "/particles/ZamboniSmoke.png", "start": 10955330, "end": 10957615}, {"filename": "/particles/ZombieArm.png", "start": 10957615, "end": 10960485}, {"filename": "/particles/ZombieBackupDancerHead.png", "start": 10960485, "end": 10966059}, {"filename": "/particles/ZombieBalloonHead.png", "start": 10966059, "end": 10972209}, {"filename": "/particles/ZombieBobsledHead.png", "start": 10972209, "end": 10978557}, {"filename": "/particles/ZombieDancerHead.png", "start": 10978557, "end": 10992575}, {"filename": "/particles/ZombieDiggerArm.png", "start": 10992575, "end": 10996316}, {"filename": "/particles/ZombieDiggerHead.png", "start": 10996316, "end": 11003228}, {"filename": "/particles/ZombieDolphinRiderHead.png", "start": 11003228, "end": 11008945}, {"filename": "/particles/ZombieFootballHead.png", "start": 11008945, "end": 11014687}, {"filename": "/particles/ZombieFutureGlasses.png", "start": 11014687, "end": 11032012}, {"filename": "/particles/ZombieHead.png", "start": 11032012, "end": 11038520}, {"filename": "/particles/ZombieImpHead.png", "start": 11038520, "end": 11042535}, {"filename": "/particles/ZombieJackboxArm.png", "start": 11042535, "end": 11046443}, {"filename": "/particles/ZombieLadderHead.png", "start": 11046443, "end": 11053148}, {"filename": "/particles/ZombiePogo.png", "start": 11053148, "end": 11061478}, {"filename": "/particles/ZombiePogoHead.png", "start": 11061478, "end": 11069310}, {"filename": "/particles/ZombiePoleVaulterHead.png", "start": 11069310, "end": 11076723}, {"filename": "/particles/ZombieYetiHead.png", "start": 11076723, "end": 11093085}, {"filename": "/particles/Zombie_boss_fireball_additiveparticle.png", "start": 11093085, "end": 11093273}, {"filename": "/particles/Zombie_boss_fireball_groundparticles.png", "start": 11093273, "end": 11096659}, {"filename": "/particles/Zombie_boss_fireball_particles.png", "start": 11096659, "end": 11113818}, {"filename": "/particles/Zombie_boss_iceball_groundparticles.png", "start": 11113818, "end": 11119626}, {"filename": "/particles/Zombie_boss_iceball_particles.png", "start": 11119626, "end": 11125146}, {"filename": "/particles/Zombie_seaweed.png", "start": 11125146, "end": 11135865}, {"filename": "/particles/Zomboss_particles.png", "start": 11135865, "end": 11156708}, {"filename": "/particles/glow_particle1.png", "start": 11156708, "end": 11156852}, {"filename": "/particles/pea_splats.png", "start": 11156852, "end": 11160842}, {"filename": "/particles/vase_chunks.png", "start": 11160842, "end": 11189199}, {"filename": "/properties/LawnStrings.txt", "start": 11189199, "end": 11274675}, {"filename": "/properties/PATCH", "start": 11274675, "end": 11274675}, {"filename": "/properties/partner.xml", "start": 11274675, "end": 11274902}, {"filename": "/properties/partner.xml.sig", "start": 11274902, "end": 11274926}, {"filename": "/properties/partner_logo.jpg", "start": 11274926, "end": 11280425}, {"filename": "/properties/resources.xml", "start": 11280425, "end": 11323854}, {"filename": "/reanim/AC_RunActiveContent.js", "start": 11323854, "end": 11331883}, {"filename": "/reanim/Blover_blink.png", "start": 11331883, "end": 11332603}, {"filename": "/reanim/Blover_dirt_back.png", "start": 11332603, "end": 11332904}, {"filename": "/reanim/Blover_dirt_front.png", "start": 11332904, "end": 11333229}, {"filename": "/reanim/Blover_head.png", "start": 11333229, "end": 11336164}, {"filename": "/reanim/Blover_head2.png", "start": 11336164, "end": 11339118}, {"filename": "/reanim/Blover_petal.png", "start": 11339118, "end": 11340908}, {"filename": "/reanim/Blover_stem1.png", "start": 11340908, "end": 11341891}, {"filename": "/reanim/Blover_stem2.png", "start": 11341891, "end": 11342507}, {"filename": "/reanim/Cabbagepult_basket.png", "start": 11342507, "end": 11347277}, {"filename": "/reanim/Cabbagepult_basket_overlay.png", "start": 11347277, "end": 11351019}, {"filename": "/reanim/Cabbagepult_basketvine1.png", "start": 11351019, "end": 11352029}, {"filename": "/reanim/Cabbagepult_basketvine2.png", "start": 11352029, "end": 11353064}, {"filename": "/reanim/Cabbagepult_basketvine3.png", "start": 11353064, "end": 11353751}, {"filename": "/reanim/Cabbagepult_basketvine4.png", "start": 11353751, "end": 11354178}, {"filename": "/reanim/Cabbagepult_blink1.png", "start": 11354178, "end": 11354859}, {"filename": "/reanim/Cabbagepult_blink2.png", "start": 11354859, "end": 11355472}, {"filename": "/reanim/Cabbagepult_cabbage.png", "start": 11355472, "end": 11357530}, {"filename": "/reanim/Cabbagepult_eyebrow.png", "start": 11357530, "end": 11357950}, {"filename": "/reanim/Cabbagepult_eyebrow1.png", "start": 11357950, "end": 11358520}, {"filename": "/reanim/Cabbagepult_eyebrow2.png", "start": 11358520, "end": 11359047}, {"filename": "/reanim/Cabbagepult_head.png", "start": 11359047, "end": 11363930}, {"filename": "/reanim/Cabbagepult_leaf.png", "start": 11363930, "end": 11364915}, {"filename": "/reanim/Cabbagepult_stalk1.png", "start": 11364915, "end": 11365531}, {"filename": "/reanim/Cabbagepult_stalk2.png", "start": 11365531, "end": 11366128}, {"filename": "/reanim/Cabbagepult_stalk3.png", "start": 11366128, "end": 11366742}, {"filename": "/reanim/Cabbagepult_stalk4.png", "start": 11366742, "end": 11367297}, {"filename": "/reanim/Cabbagepult_stalk5.png", "start": 11367297, "end": 11368464}, {"filename": "/reanim/Cactus_arm1_1.png", "start": 11368464, "end": 11371551}, {"filename": "/reanim/Cactus_arm1_2.png", "start": 11371551, "end": 11372815}, {"filename": "/reanim/Cactus_arm2_1.png", "start": 11372815, "end": 11374763}, {"filename": "/reanim/Cactus_arm2_2.png", "start": 11374763, "end": 11375999}, {"filename": "/reanim/Cactus_blink1.png", "start": 11375999, "end": 11377013}, {"filename": "/reanim/Cactus_blink2.png", "start": 11377013, "end": 11377970}, {"filename": "/reanim/Cactus_body1.png", "start": 11377970, "end": 11384362}, {"filename": "/reanim/Cactus_body2.png", "start": 11384362, "end": 11386970}, {"filename": "/reanim/Cactus_body3.png", "start": 11386970, "end": 11391232}, {"filename": "/reanim/Cactus_body_overlay.png", "start": 11391232, "end": 11392732}, {"filename": "/reanim/Cactus_body_overlay2.png", "start": 11392732, "end": 11394058}, {"filename": "/reanim/Cactus_flower.png", "start": 11394058, "end": 11397260}, {"filename": "/reanim/Cactus_flower_top.png", "start": 11397260, "end": 11397501}, {"filename": "/reanim/Cactus_lips.png", "start": 11397501, "end": 11398648}, {"filename": "/reanim/Cactus_mouth.png", "start": 11398648, "end": 11398896}, {"filename": "/reanim/Caltrop_blink1.png", "start": 11398896, "end": 11400189}, {"filename": "/reanim/Caltrop_blink2.png", "start": 11400189, "end": 11401429}, {"filename": "/reanim/Caltrop_body.png", "start": 11401429, "end": 11407976}, {"filename": "/reanim/Caltrop_body2.png", "start": 11407976, "end": 11414309}, {"filename": "/reanim/Caltrop_horn1.png", "start": 11414309, "end": 11415525}, {"filename": "/reanim/Caltrop_horn2.png", "start": 11415525, "end": 11416711}, {"filename": "/reanim/Caltrop_horn3.png", "start": 11416711, "end": 11417716}, {"filename": "/reanim/Caltrop_horn4.png", "start": 11417716, "end": 11418938}, {"filename": "/reanim/Cattail_blink1.png", "start": 11418938, "end": 11421167}, {"filename": "/reanim/Cattail_blink2.png", "start": 11421167, "end": 11423360}, {"filename": "/reanim/Cattail_eyebrow1.png", "start": 11423360, "end": 11424134}, {"filename": "/reanim/Cattail_eyebrow2.png", "start": 11424134, "end": 11424534}, {"filename": "/reanim/Cattail_hat.png", "start": 11424534, "end": 11433352}, {"filename": "/reanim/Cattail_head.png", "start": 11433352, "end": 11439345}, {"filename": "/reanim/Cattail_paw1.png", "start": 11439345, "end": 11441406}, {"filename": "/reanim/Cattail_paw2.png", "start": 11441406, "end": 11443342}, {"filename": "/reanim/Cattail_paw3.png", "start": 11443342, "end": 11444826}, {"filename": "/reanim/Cattail_spike.png", "start": 11444826, "end": 11445677}, {"filename": "/reanim/Cattail_tail.png", "start": 11445677, "end": 11447979}, {"filename": "/reanim/Cattail_tail2.png", "start": 11447979, "end": 11450385}, {"filename": "/reanim/Cattail_tail2_overlay.png", "start": 11450385, "end": 11451977}, {"filename": "/reanim/CherryBomb_leaf1.png", "start": 11451977, "end": 11453019}, {"filename": "/reanim/CherryBomb_leaf1tip.png", "start": 11453019, "end": 11453560}, {"filename": "/reanim/CherryBomb_leaf2.png", "start": 11453560, "end": 11454367}, {"filename": "/reanim/CherryBomb_leaf2tip.png", "start": 11454367, "end": 11454612}, {"filename": "/reanim/CherryBomb_leaf3.png", "start": 11454612, "end": 11455521}, {"filename": "/reanim/CherryBomb_left1.png", "start": 11455521, "end": 11458745}, {"filename": "/reanim/CherryBomb_left3.png", "start": 11458745, "end": 11462931}, {"filename": "/reanim/CherryBomb_lefteye11.png", "start": 11462931, "end": 11463592}, {"filename": "/reanim/CherryBomb_lefteye12.png", "start": 11463592, "end": 11464317}, {"filename": "/reanim/CherryBomb_lefteye13.png", "start": 11464317, "end": 11465237}, {"filename": "/reanim/CherryBomb_lefteye14.png", "start": 11465237, "end": 11466340}, {"filename": "/reanim/CherryBomb_lefteye15.png", "start": 11466340, "end": 11467583}, {"filename": "/reanim/CherryBomb_lefteye21.png", "start": 11467583, "end": 11468741}, {"filename": "/reanim/CherryBomb_lefteye22.png", "start": 11468741, "end": 11469758}, {"filename": "/reanim/CherryBomb_lefteye23.png", "start": 11469758, "end": 11471010}, {"filename": "/reanim/CherryBomb_lefteye24.png", "start": 11471010, "end": 11472214}, {"filename": "/reanim/CherryBomb_lefteye25.png", "start": 11472214, "end": 11473536}, {"filename": "/reanim/CherryBomb_leftmouth1.png", "start": 11473536, "end": 11474681}, {"filename": "/reanim/CherryBomb_leftmouth2.png", "start": 11474681, "end": 11475987}, {"filename": "/reanim/CherryBomb_leftmouth3.png", "start": 11475987, "end": 11476949}, {"filename": "/reanim/CherryBomb_leftmouth4.png", "start": 11476949, "end": 11477964}, {"filename": "/reanim/CherryBomb_leftmouth5.png", "start": 11477964, "end": 11479103}, {"filename": "/reanim/CherryBomb_leftstem.png", "start": 11479103, "end": 11480227}, {"filename": "/reanim/CherryBomb_right1.png", "start": 11480227, "end": 11482909}, {"filename": "/reanim/CherryBomb_right3.png", "start": 11482909, "end": 11487056}, {"filename": "/reanim/CherryBomb_righteye11.png", "start": 11487056, "end": 11487681}, {"filename": "/reanim/CherryBomb_righteye12.png", "start": 11487681, "end": 11488183}, {"filename": "/reanim/CherryBomb_righteye13.png", "start": 11488183, "end": 11488784}, {"filename": "/reanim/CherryBomb_righteye14.png", "start": 11488784, "end": 11489528}, {"filename": "/reanim/CherryBomb_righteye15.png", "start": 11489528, "end": 11490450}, {"filename": "/reanim/CherryBomb_righteye21.png", "start": 11490450, "end": 11491252}, {"filename": "/reanim/CherryBomb_righteye22.png", "start": 11491252, "end": 11492134}, {"filename": "/reanim/CherryBomb_righteye23.png", "start": 11492134, "end": 11493138}, {"filename": "/reanim/CherryBomb_righteye24.png", "start": 11493138, "end": 11494445}, {"filename": "/reanim/CherryBomb_righteye25.png", "start": 11494445, "end": 11495523}, {"filename": "/reanim/CherryBomb_rightmouth1.png", "start": 11495523, "end": 11495951}, {"filename": "/reanim/CherryBomb_rightmouth2.png", "start": 11495951, "end": 11496570}, {"filename": "/reanim/CherryBomb_rightmouth3.png", "start": 11496570, "end": 11497431}, {"filename": "/reanim/CherryBomb_rightmouth4.png", "start": 11497431, "end": 11498498}, {"filename": "/reanim/CherryBomb_rightmouth5.png", "start": 11498498, "end": 11499696}, {"filename": "/reanim/CherryBomb_rightstem.png", "start": 11499696, "end": 11501976}, {"filename": "/reanim/Chomper_Headleaf1.png", "start": 11501976, "end": 11503001}, {"filename": "/reanim/Chomper_Headleaf2.png", "start": 11503001, "end": 11504046}, {"filename": "/reanim/Chomper_Headleaf3.png", "start": 11504046, "end": 11504739}, {"filename": "/reanim/Chomper_Headleaf4.png", "start": 11504739, "end": 11505487}, {"filename": "/reanim/Chomper_bottomlip.png", "start": 11505487, "end": 11513175}, {"filename": "/reanim/Chomper_groundleaf1.png", "start": 11513175, "end": 11515514}, {"filename": "/reanim/Chomper_groundleaf1tip.png", "start": 11515514, "end": 11516827}, {"filename": "/reanim/Chomper_groundleaf2.png", "start": 11516827, "end": 11518943}, {"filename": "/reanim/Chomper_groundleaf2tip.png", "start": 11518943, "end": 11519692}, {"filename": "/reanim/Chomper_groundleaf3.png", "start": 11519692, "end": 11521411}, {"filename": "/reanim/Chomper_groundleaf4.png", "start": 11521411, "end": 11523095}, {"filename": "/reanim/Chomper_insidemouth.png", "start": 11523095, "end": 11527478}, {"filename": "/reanim/Chomper_spike.png", "start": 11527478, "end": 11528314}, {"filename": "/reanim/Chomper_stem1.png", "start": 11528314, "end": 11528917}, {"filename": "/reanim/Chomper_stem2.png", "start": 11528917, "end": 11530686}, {"filename": "/reanim/Chomper_stem3.png", "start": 11530686, "end": 11531118}, {"filename": "/reanim/Chomper_stomach.png", "start": 11531118, "end": 11533967}, {"filename": "/reanim/Chomper_tongue.png", "start": 11533967, "end": 11535177}, {"filename": "/reanim/Chomper_topjaw.png", "start": 11535177, "end": 11541413}, {"filename": "/reanim/Chomper_underjaw.png", "start": 11541413, "end": 11552394}, {"filename": "/reanim/CobCannon_blink1.png", "start": 11552394, "end": 11554028}, {"filename": "/reanim/CobCannon_blink2.png", "start": 11554028, "end": 11555607}, {"filename": "/reanim/CobCannon_cob.png", "start": 11555607, "end": 11576601}, {"filename": "/reanim/CobCannon_exhaust.png", "start": 11576601, "end": 11578882}, {"filename": "/reanim/CobCannon_fuse.png", "start": 11578882, "end": 11580535}, {"filename": "/reanim/CobCannon_husk1.png", "start": 11580535, "end": 11595831}, {"filename": "/reanim/CobCannon_husk2.png", "start": 11595831, "end": 11606113}, {"filename": "/reanim/CobCannon_husk3.2.png", "start": 11606113, "end": 11614883}, {"filename": "/reanim/CobCannon_husk3.png", "start": 11614883, "end": 11620135}, {"filename": "/reanim/CobCannon_husk4.2.png", "start": 11620135, "end": 11626999}, {"filename": "/reanim/CobCannon_husk4.png", "start": 11626999, "end": 11631572}, {"filename": "/reanim/CobCannon_log.png", "start": 11631572, "end": 11639488}, {"filename": "/reanim/CobCannon_wheel.png", "start": 11639488, "end": 11647458}, {"filename": "/reanim/Coffeebean_eyelid.png", "start": 11647458, "end": 11648346}, {"filename": "/reanim/Coffeebean_eyelid2.png", "start": 11648346, "end": 11649229}, {"filename": "/reanim/Coffeebean_eyelid3.png", "start": 11649229, "end": 11650087}, {"filename": "/reanim/Coffeebean_head1.png", "start": 11650087, "end": 11656952}, {"filename": "/reanim/Coffeebean_head10.png", "start": 11656952, "end": 11660517}, {"filename": "/reanim/Coffeebean_head11.png", "start": 11660517, "end": 11663126}, {"filename": "/reanim/Coffeebean_head12.png", "start": 11663126, "end": 11664796}, {"filename": "/reanim/Coffeebean_head2.png", "start": 11664796, "end": 11670867}, {"filename": "/reanim/Coffeebean_head3.png", "start": 11670867, "end": 11676170}, {"filename": "/reanim/Coffeebean_head4.png", "start": 11676170, "end": 11677498}, {"filename": "/reanim/Coffeebean_head5.png", "start": 11677498, "end": 11679982}, {"filename": "/reanim/Coffeebean_head6.png", "start": 11679982, "end": 11683190}, {"filename": "/reanim/Coffeebean_head7.png", "start": 11683190, "end": 11687529}, {"filename": "/reanim/Coffeebean_head8.png", "start": 11687529, "end": 11692949}, {"filename": "/reanim/Coffeebean_head9.png", "start": 11692949, "end": 11697080}, {"filename": "/reanim/Coffeebean_leaf.png", "start": 11697080, "end": 11698946}, {"filename": "/reanim/CoinGlow.png", "start": 11698946, "end": 11702066}, {"filename": "/reanim/Concept_Zombie/Zombie_Head.png", "start": 11702066, "end": 11708139}, {"filename": "/reanim/Concept_Zombie/Zombie_Jawe.png", "start": 11708139, "end": 11709055}, {"filename": "/reanim/Concept_Zombie/Zombie_body.png", "start": 11709055, "end": 11714656}, {"filename": "/reanim/Concept_Zombie/Zombie_head2.png", "start": 11714656, "end": 11720035}, {"filename": "/reanim/Concept_Zombie/Zombie_neck.png", "start": 11720035, "end": 11720165}, {"filename": "/reanim/Concept_Zombie/Zombie_tie.png", "start": 11720165, "end": 11721502}, {"filename": "/reanim/Concept_Zombie/Zombie_tie2.png", "start": 11721502, "end": 11722621}, {"filename": "/reanim/Cornpult_blink1.png", "start": 11722621, "end": 11723347}, {"filename": "/reanim/Cornpult_blink2.png", "start": 11723347, "end": 11724102}, {"filename": "/reanim/Cornpult_body.png", "start": 11724102, "end": 11730671}, {"filename": "/reanim/Cornpult_butter.png", "start": 11730671, "end": 11734536}, {"filename": "/reanim/Cornpult_butter_splat.png", "start": 11734536, "end": 11739022}, {"filename": "/reanim/Cornpult_eyebrow.png", "start": 11739022, "end": 11739467}, {"filename": "/reanim/Cornpult_husk1.png", "start": 11739467, "end": 11741016}, {"filename": "/reanim/Cornpult_husk2.png", "start": 11741016, "end": 11742226}, {"filename": "/reanim/Cornpult_husk3.png", "start": 11742226, "end": 11743297}, {"filename": "/reanim/Cornpult_husk4.png", "start": 11743297, "end": 11744350}, {"filename": "/reanim/Cornpult_husk5.png", "start": 11744350, "end": 11745256}, {"filename": "/reanim/Cornpult_husk6.png", "start": 11745256, "end": 11745804}, {"filename": "/reanim/Cornpult_husktip1.png", "start": 11745804, "end": 11746461}, {"filename": "/reanim/Cornpult_husktip2.png", "start": 11746461, "end": 11746957}, {"filename": "/reanim/Cornpult_husktip3.png", "start": 11746957, "end": 11747413}, {"filename": "/reanim/Cornpult_kernal.png", "start": 11747413, "end": 11748601}, {"filename": "/reanim/Cornpult_stalk1.png", "start": 11748601, "end": 11749135}, {"filename": "/reanim/Cornpult_stalk2.png", "start": 11749135, "end": 11749764}, {"filename": "/reanim/Cornpult_stalk3.png", "start": 11749764, "end": 11750309}, {"filename": "/reanim/Cornpult_stalk4.png", "start": 11750309, "end": 11750779}, {"filename": "/reanim/CrazyDave_Zombie_arm1.png", "start": 11750779, "end": 11784665}, {"filename": "/reanim/CrazyDave_beard.png", "start": 11784665, "end": 11810607}, {"filename": "/reanim/CrazyDave_blink1.png", "start": 11810607, "end": 11813285}, {"filename": "/reanim/CrazyDave_blink2.png", "start": 11813285, "end": 11815660}, {"filename": "/reanim/CrazyDave_body1.jpg", "start": 11815660, "end": 11829636}, {"filename": "/reanim/CrazyDave_body1_.png", "start": 11829636, "end": 11840020}, {"filename": "/reanim/CrazyDave_body2.png", "start": 11840020, "end": 11927340}, {"filename": "/reanim/CrazyDave_eye.png", "start": 11927340, "end": 11930053}, {"filename": "/reanim/CrazyDave_eyebrow.png", "start": 11930053, "end": 11931254}, {"filename": "/reanim/CrazyDave_foot1.png", "start": 11931254, "end": 11956806}, {"filename": "/reanim/CrazyDave_foot2.png", "start": 11956806, "end": 11974855}, {"filename": "/reanim/CrazyDave_handinghand.png", "start": 11974855, "end": 11989467}, {"filename": "/reanim/CrazyDave_handinghand2.png", "start": 11989467, "end": 11992661}, {"filename": "/reanim/CrazyDave_handinghand3.png", "start": 11992661, "end": 11995684}, {"filename": "/reanim/CrazyDave_head.png", "start": 11995684, "end": 12041981}, {"filename": "/reanim/CrazyDave_innerarm.png", "start": 12041981, "end": 12051767}, {"filename": "/reanim/CrazyDave_innerfinger1.png", "start": 12051767, "end": 12054633}, {"filename": "/reanim/CrazyDave_innerfinger2.png", "start": 12054633, "end": 12057814}, {"filename": "/reanim/CrazyDave_innerfinger3.png", "start": 12057814, "end": 12060955}, {"filename": "/reanim/CrazyDave_innerfinger4.png", "start": 12060955, "end": 12063734}, {"filename": "/reanim/CrazyDave_innerhand.png", "start": 12063734, "end": 12072867}, {"filename": "/reanim/CrazyDave_innerpants.png", "start": 12072867, "end": 12079221}, {"filename": "/reanim/CrazyDave_mouth1.png", "start": 12079221, "end": 12083397}, {"filename": "/reanim/CrazyDave_mouth2.png", "start": 12083397, "end": 12084649}, {"filename": "/reanim/CrazyDave_mouth3.png", "start": 12084649, "end": 12086284}, {"filename": "/reanim/CrazyDave_mouth4.png", "start": 12086284, "end": 12087733}, {"filename": "/reanim/CrazyDave_mouth5.png", "start": 12087733, "end": 12089537}, {"filename": "/reanim/CrazyDave_mouth6.png", "start": 12089537, "end": 12090038}, {"filename": "/reanim/CrazyDave_outerarm.png", "start": 12090038, "end": 12106021}, {"filename": "/reanim/CrazyDave_outerfinger1.png", "start": 12106021, "end": 12109180}, {"filename": "/reanim/CrazyDave_outerfinger2.png", "start": 12109180, "end": 12111938}, {"filename": "/reanim/CrazyDave_outerfinger3.png", "start": 12111938, "end": 12114668}, {"filename": "/reanim/CrazyDave_outerfinger4.png", "start": 12114668, "end": 12117147}, {"filename": "/reanim/CrazyDave_outerhand.png", "start": 12117147, "end": 12124821}, {"filename": "/reanim/CrazyDave_pot.png", "start": 12124821, "end": 12143547}, {"filename": "/reanim/CrazyDave_pot_inside.png", "start": 12143547, "end": 12148019}, {"filename": "/reanim/CrazyDave_zombie_arm2.png", "start": 12148019, "end": 12183135}, {"filename": "/reanim/CrazyDave_zombie_body.png", "start": 12183135, "end": 12197848}, {"filename": "/reanim/CrazyDave_zombie_foot1.png", "start": 12197848, "end": 12212651}, {"filename": "/reanim/CrazyDave_zombie_foot2.png", "start": 12212651, "end": 12226581}, {"filename": "/reanim/CrazyDave_zombie_grabhand.png", "start": 12226581, "end": 12235586}, {"filename": "/reanim/CrazyDave_zombie_hand1.png", "start": 12235586, "end": 12250599}, {"filename": "/reanim/CrazyDave_zombie_hand2.png", "start": 12250599, "end": 12265612}, {"filename": "/reanim/CrazyDave_zombie_head1.png", "start": 12265612, "end": 12300515}, {"filename": "/reanim/CrazyDave_zombie_head2.png", "start": 12300515, "end": 12306919}, {"filename": "/reanim/CrazyDave_zombie_lowerleg1.png", "start": 12306919, "end": 12315939}, {"filename": "/reanim/CrazyDave_zombie_lowerleg2.png", "start": 12315939, "end": 12331451}, {"filename": "/reanim/CrazyDave_zombie_rope.png", "start": 12331451, "end": 12332547}, {"filename": "/reanim/CrazyDave_zombie_upperleg1.png", "start": 12332547, "end": 12338753}, {"filename": "/reanim/CrazyDave_zombie_upperleg2.png", "start": 12338753, "end": 12348608}, {"filename": "/reanim/Credits_CircleFade.png", "start": 12348608, "end": 12352717}, {"filename": "/reanim/Credits_CrazyDave_rope.png", "start": 12352717, "end": 12353850}, {"filename": "/reanim/Credits_DiscoLights.png", "start": 12353850, "end": 12357374}, {"filename": "/reanim/Credits_Flower_petal1.png", "start": 12357374, "end": 12361598}, {"filename": "/reanim/Credits_Flower_petal2.png", "start": 12361598, "end": 12368768}, {"filename": "/reanim/Credits_Flower_petal3.png", "start": 12368768, "end": 12374880}, {"filename": "/reanim/Credits_Flower_petal4.png", "start": 12374880, "end": 12382612}, {"filename": "/reanim/Credits_Flower_petal5.png", "start": 12382612, "end": 12388622}, {"filename": "/reanim/Credits_Flower_petal6.png", "start": 12388622, "end": 12396453}, {"filename": "/reanim/Credits_Flower_petal7.png", "start": 12396453, "end": 12401529}, {"filename": "/reanim/Credits_Flower_petal8.png", "start": 12401529, "end": 12406154}, {"filename": "/reanim/Credits_MTV.png", "start": 12406154, "end": 12423889}, {"filename": "/reanim/Credits_WhiteLine.png", "start": 12423889, "end": 12425000}, {"filename": "/reanim/Credits_box.png", "start": 12425000, "end": 12425149}, {"filename": "/reanim/Credits_fogmachine.png", "start": 12425149, "end": 12430005}, {"filename": "/reanim/Credits_jaw.png", "start": 12430005, "end": 12443468}, {"filename": "/reanim/Credits_light_blue.png", "start": 12443468, "end": 12446116}, {"filename": "/reanim/Credits_light_red.png", "start": 12446116, "end": 12452117}, {"filename": "/reanim/Credits_light_yellow.png", "start": 12452117, "end": 12456723}, {"filename": "/reanim/Credits_lights.png", "start": 12456723, "end": 12471773}, {"filename": "/reanim/Credits_mic.png", "start": 12471773, "end": 12475868}, {"filename": "/reanim/Credits_nozombies.jpg", "start": 12475868, "end": 12489710}, {"filename": "/reanim/Credits_plate.png", "start": 12489710, "end": 12502930}, {"filename": "/reanim/Credits_plateshadow.png", "start": 12502930, "end": 12503575}, {"filename": "/reanim/Credits_sadheart.png", "start": 12503575, "end": 12515486}, {"filename": "/reanim/Credits_sadheart_happy.png", "start": 12515486, "end": 12516250}, {"filename": "/reanim/Credits_speaker.png", "start": 12516250, "end": 12523462}, {"filename": "/reanim/Credits_speaker_overlay.png", "start": 12523462, "end": 12529295}, {"filename": "/reanim/Credits_stage.png", "start": 12529295, "end": 12556732}, {"filename": "/reanim/Credits_throat.jpg", "start": 12556732, "end": 12572813}, {"filename": "/reanim/Credits_wearetheundead.jpg", "start": 12572813, "end": 12594890}, {"filename": "/reanim/Credits_wearetheundead_.png", "start": 12594890, "end": 12601777}, {"filename": "/reanim/Diamond.png", "start": 12601777, "end": 12606898}, {"filename": "/reanim/Diamond_shine1.png", "start": 12606898, "end": 12608856}, {"filename": "/reanim/Diamond_shine2.png", "start": 12608856, "end": 12611620}, {"filename": "/reanim/Diamond_shine3.png", "start": 12611620, "end": 12614492}, {"filename": "/reanim/Diamond_shine4.png", "start": 12614492, "end": 12617292}, {"filename": "/reanim/Diamond_shine5.png", "start": 12617292, "end": 12619261}, {"filename": "/reanim/Digger_rising_dirt.png", "start": 12619261, "end": 12620546}, {"filename": "/reanim/Digger_rising_dirt2.png", "start": 12620546, "end": 12622747}, {"filename": "/reanim/Digger_rising_dirt3.png", "start": 12622747, "end": 12626135}, {"filename": "/reanim/Digger_rising_dirt4.png", "start": 12626135, "end": 12630137}, {"filename": "/reanim/Digger_rising_dirt5.png", "start": 12630137, "end": 12635194}, {"filename": "/reanim/Digger_rising_dirt6.png", "start": 12635194, "end": 12640892}, {"filename": "/reanim/Digger_rising_dirt7.png", "start": 12640892, "end": 12647293}, {"filename": "/reanim/Digger_rising_dirt8.png", "start": 12647293, "end": 12654558}, {"filename": "/reanim/DoomShroom_body.png", "start": 12654558, "end": 12658382}, {"filename": "/reanim/DoomShroom_head1.png", "start": 12658382, "end": 12664528}, {"filename": "/reanim/DoomShroom_head2.png", "start": 12664528, "end": 12672634}, {"filename": "/reanim/DoomShroom_head3.png", "start": 12672634, "end": 12683859}, {"filename": "/reanim/DoomShroom_sleepinghead.png", "start": 12683859, "end": 12689751}, {"filename": "/reanim/FinalWave.png", "start": 12689751, "end": 12694381}, {"filename": "/reanim/FirePea.png", "start": 12694381, "end": 12696530}, {"filename": "/reanim/FirePea_flame1.png", "start": 12696530, "end": 12698934}, {"filename": "/reanim/FirePea_flame2.png", "start": 12698934, "end": 12700990}, {"filename": "/reanim/FirePea_flame3.png", "start": 12700990, "end": 12703087}, {"filename": "/reanim/FirePea_spark.png", "start": 12703087, "end": 12703915}, {"filename": "/reanim/FumeShroom_blink1.png", "start": 12703915, "end": 12704994}, {"filename": "/reanim/FumeShroom_blink2.png", "start": 12704994, "end": 12706288}, {"filename": "/reanim/FumeShroom_body.png", "start": 12706288, "end": 12711562}, {"filename": "/reanim/FumeShroom_head.png", "start": 12711562, "end": 12720989}, {"filename": "/reanim/FumeShroom_spout.png", "start": 12720989, "end": 12721804}, {"filename": "/reanim/FumeShroom_tip.png", "start": 12721804, "end": 12723118}, {"filename": "/reanim/Garlic_blink1.png", "start": 12723118, "end": 12724232}, {"filename": "/reanim/Garlic_blink2.png", "start": 12724232, "end": 12725288}, {"filename": "/reanim/Garlic_body1.png", "start": 12725288, "end": 12732481}, {"filename": "/reanim/Garlic_body2.png", "start": 12732481, "end": 12739484}, {"filename": "/reanim/Garlic_body3.png", "start": 12739484, "end": 12745976}, {"filename": "/reanim/Garlic_stem1.png", "start": 12745976, "end": 12746452}, {"filename": "/reanim/Garlic_stem2.png", "start": 12746452, "end": 12746844}, {"filename": "/reanim/Garlic_stem3.png", "start": 12746844, "end": 12747386}, {"filename": "/reanim/Garlic_stink1.png", "start": 12747386, "end": 12748918}, {"filename": "/reanim/Garlic_stink2.png", "start": 12748918, "end": 12750181}, {"filename": "/reanim/Garlic_stink3.png", "start": 12750181, "end": 12751058}, {"filename": "/reanim/Garlic_stink4.png", "start": 12751058, "end": 12751553}, {"filename": "/reanim/GatlingPea_barrel.png", "start": 12751553, "end": 12753140}, {"filename": "/reanim/GatlingPea_blink1.png", "start": 12753140, "end": 12754853}, {"filename": "/reanim/GatlingPea_blink2.png", "start": 12754853, "end": 12756478}, {"filename": "/reanim/GatlingPea_head.png", "start": 12756478, "end": 12763458}, {"filename": "/reanim/GatlingPea_helmet.png", "start": 12763458, "end": 12773002}, {"filename": "/reanim/GatlingPea_mouth.png", "start": 12773002, "end": 12778111}, {"filename": "/reanim/GatlingPea_mouth_overlay.png", "start": 12778111, "end": 12782064}, {"filename": "/reanim/GloomShroom_base.png", "start": 12782064, "end": 12785665}, {"filename": "/reanim/GloomShroom_blink1.png", "start": 12785665, "end": 12789055}, {"filename": "/reanim/GloomShroom_blink2.png", "start": 12789055, "end": 12792349}, {"filename": "/reanim/GloomShroom_face1.png", "start": 12792349, "end": 12799334}, {"filename": "/reanim/GloomShroom_face2.png", "start": 12799334, "end": 12806345}, {"filename": "/reanim/GloomShroom_head.png", "start": 12806345, "end": 12814967}, {"filename": "/reanim/GloomShroom_shooter1.png", "start": 12814967, "end": 12816635}, {"filename": "/reanim/GloomShroom_shooter2.png", "start": 12816635, "end": 12818295}, {"filename": "/reanim/GloomShroom_shooter3.png", "start": 12818295, "end": 12819385}, {"filename": "/reanim/GloomShroom_shooter4.png", "start": 12819385, "end": 12821012}, {"filename": "/reanim/GloomShroom_shooter5.png", "start": 12821012, "end": 12822502}, {"filename": "/reanim/GloomShroom_stem1.png", "start": 12822502, "end": 12823281}, {"filename": "/reanim/GloomShroom_stem2.png", "start": 12823281, "end": 12824818}, {"filename": "/reanim/GloomShroom_stem3.png", "start": 12824818, "end": 12826006}, {"filename": "/reanim/GoldMagnet_bigspark1.png", "start": 12826006, "end": 12827885}, {"filename": "/reanim/GoldMagnet_bigspark2.png", "start": 12827885, "end": 12829927}, {"filename": "/reanim/GoldMagnet_bigspark3.png", "start": 12829927, "end": 12831661}, {"filename": "/reanim/GoldMagnet_blink1.png", "start": 12831661, "end": 12834581}, {"filename": "/reanim/GoldMagnet_blink2.png", "start": 12834581, "end": 12837426}, {"filename": "/reanim/GoldMagnet_eyebrow.png", "start": 12837426, "end": 12837846}, {"filename": "/reanim/GoldMagnet_head1.png", "start": 12837846, "end": 12854131}, {"filename": "/reanim/GoldMagnet_head2.png", "start": 12854131, "end": 12868101}, {"filename": "/reanim/GoldMagnet_head3.png", "start": 12868101, "end": 12878628}, {"filename": "/reanim/GoldMagnet_leaf1.png", "start": 12878628, "end": 12880420}, {"filename": "/reanim/GoldMagnet_leaf2.png", "start": 12880420, "end": 12882266}, {"filename": "/reanim/GoldMagnet_leaf3.png", "start": 12882266, "end": 12884493}, {"filename": "/reanim/GoldMagnet_leaf4.png", "start": 12884493, "end": 12885628}, {"filename": "/reanim/GoldMagnet_leaf5.png", "start": 12885628, "end": 12886766}, {"filename": "/reanim/GoldMagnet_smallspark1.png", "start": 12886766, "end": 12888261}, {"filename": "/reanim/GoldMagnet_smallspark2.png", "start": 12888261, "end": 12889562}, {"filename": "/reanim/GoldMagnet_smallspark3.png", "start": 12889562, "end": 12890977}, {"filename": "/reanim/GoldMagnet_stem.png", "start": 12890977, "end": 12892434}, {"filename": "/reanim/Gravebuster_eyebrows.png", "start": 12892434, "end": 12893903}, {"filename": "/reanim/Gravebuster_facevine.png", "start": 12893903, "end": 12894553}, {"filename": "/reanim/Gravebuster_head.png", "start": 12894553, "end": 12899226}, {"filename": "/reanim/Gravebuster_leaf1.png", "start": 12899226, "end": 12899907}, {"filename": "/reanim/Gravebuster_leaf2.png", "start": 12899907, "end": 12900379}, {"filename": "/reanim/Gravebuster_tooth1.png", "start": 12900379, "end": 12901605}, {"filename": "/reanim/Gravebuster_tooth2.png", "start": 12901605, "end": 12902627}, {"filename": "/reanim/Gravebuster_tooth3.png", "start": 12902627, "end": 12903511}, {"filename": "/reanim/Gravebuster_tooth4.png", "start": 12903511, "end": 12904556}, {"filename": "/reanim/Gravebuster_tooth5.png", "start": 12904556, "end": 12905650}, {"filename": "/reanim/Gravebuster_tooth6.png", "start": 12905650, "end": 12906753}, {"filename": "/reanim/Gravebuster_vines.png", "start": 12906753, "end": 12910340}, {"filename": "/reanim/Ground.png", "start": 12910340, "end": 12910557}, {"filename": "/reanim/Hammer_2.png", "start": 12910557, "end": 12912714}, {"filename": "/reanim/Hammer_3.png", "start": 12912714, "end": 12913140}, {"filename": "/reanim/HypnoShroom_body.png", "start": 12913140, "end": 12916657}, {"filename": "/reanim/HypnoShroom_eye1.png", "start": 12916657, "end": 12917531}, {"filename": "/reanim/HypnoShroom_eye2.png", "start": 12917531, "end": 12918183}, {"filename": "/reanim/HypnoShroom_head.png", "start": 12918183, "end": 12925688}, {"filename": "/reanim/HypnoShroom_sleepeye.png", "start": 12925688, "end": 12926008}, {"filename": "/reanim/IceShroom_base.png", "start": 12926008, "end": 12928846}, {"filename": "/reanim/IceShroom_blink1.png", "start": 12928846, "end": 12929541}, {"filename": "/reanim/IceShroom_blink2.png", "start": 12929541, "end": 12930249}, {"filename": "/reanim/IceShroom_body.png", "start": 12930249, "end": 12935220}, {"filename": "/reanim/IceShroom_head.png", "start": 12935220, "end": 12946041}, {"filename": "/reanim/Imitater_blink1.png", "start": 12946041, "end": 12948184}, {"filename": "/reanim/Imitater_blink2.png", "start": 12948184, "end": 12950186}, {"filename": "/reanim/Imitater_body.png", "start": 12950186, "end": 12956766}, {"filename": "/reanim/Imitater_eyebrow.png", "start": 12956766, "end": 12957129}, {"filename": "/reanim/Imitater_hat.png", "start": 12957129, "end": 12959108}, {"filename": "/reanim/Imitater_root1.png", "start": 12959108, "end": 12959607}, {"filename": "/reanim/Imitater_root2.png", "start": 12959607, "end": 12959917}, {"filename": "/reanim/Imitater_root3.png", "start": 12959917, "end": 12960304}, {"filename": "/reanim/Imitater_root4.png", "start": 12960304, "end": 12960691}, {"filename": "/reanim/Imitater_spin1.png", "start": 12960691, "end": 12968120}, {"filename": "/reanim/Imitater_spin2.png", "start": 12968120, "end": 12977093}, {"filename": "/reanim/Imitater_spin3.png", "start": 12977093, "end": 12984602}, {"filename": "/reanim/Imitater_spin4.png", "start": 12984602, "end": 12992244}, {"filename": "/reanim/Imitater_spin5.png", "start": 12992244, "end": 12999571}, {"filename": "/reanim/Imitater_spin6.png", "start": 12999571, "end": 13007662}, {"filename": "/reanim/Jalapeno_body.png", "start": 13007662, "end": 13013249}, {"filename": "/reanim/Jalapeno_body2.png", "start": 13013249, "end": 13024566}, {"filename": "/reanim/Jalapeno_cheek.png", "start": 13024566, "end": 13025299}, {"filename": "/reanim/Jalapeno_eye1.png", "start": 13025299, "end": 13026893}, {"filename": "/reanim/Jalapeno_eye2.png", "start": 13026893, "end": 13027477}, {"filename": "/reanim/Jalapeno_eyebrow1.png", "start": 13027477, "end": 13028554}, {"filename": "/reanim/Jalapeno_eyebrow2.png", "start": 13028554, "end": 13029156}, {"filename": "/reanim/Jalapeno_mouth.png", "start": 13029156, "end": 13030621}, {"filename": "/reanim/Jalapeno_stem.png", "start": 13030621, "end": 13031760}, {"filename": "/reanim/LawnMower_body.png", "start": 13031760, "end": 13042758}, {"filename": "/reanim/LawnMower_body_tricked.png", "start": 13042758, "end": 13052899}, {"filename": "/reanim/LawnMower_dice_tricked.png", "start": 13052899, "end": 13054457}, {"filename": "/reanim/LawnMower_engine.png", "start": 13054457, "end": 13057236}, {"filename": "/reanim/LawnMower_engine_tricked.png", "start": 13057236, "end": 13064769}, {"filename": "/reanim/LawnMower_exhaust.png", "start": 13064769, "end": 13065339}, {"filename": "/reanim/LawnMower_exhaust_tricked.png", "start": 13065339, "end": 13066844}, {"filename": "/reanim/LawnMower_pull.png", "start": 13066844, "end": 13067863}, {"filename": "/reanim/LawnMower_wheel1.png", "start": 13067863, "end": 13069339}, {"filename": "/reanim/LawnMower_wheel2.png", "start": 13069339, "end": 13070741}, {"filename": "/reanim/LawnMower_wheelpiece.png", "start": 13070741, "end": 13072114}, {"filename": "/reanim/LawnMower_wheelshine.png", "start": 13072114, "end": 13072465}, {"filename": "/reanim/LilyPad_blink1.png", "start": 13072465, "end": 13073886}, {"filename": "/reanim/LilyPad_blink2.png", "start": 13073886, "end": 13075237}, {"filename": "/reanim/LilyPad_body.png", "start": 13075237, "end": 13085272}, {"filename": "/reanim/Magnetshroom_dot.png", "start": 13085272, "end": 13086033}, {"filename": "/reanim/Magnetshroom_eye1.png", "start": 13086033, "end": 13086608}, {"filename": "/reanim/Magnetshroom_eye2.png", "start": 13086608, "end": 13086913}, {"filename": "/reanim/Magnetshroom_eye3.png", "start": 13086913, "end": 13087218}, {"filename": "/reanim/Magnetshroom_eyeblink1.png", "start": 13087218, "end": 13087692}, {"filename": "/reanim/Magnetshroom_eyeblink2.png", "start": 13087692, "end": 13088119}, {"filename": "/reanim/Magnetshroom_eyeblink3.png", "start": 13088119, "end": 13088901}, {"filename": "/reanim/Magnetshroom_eyeblink4.png", "start": 13088901, "end": 13089651}, {"filename": "/reanim/Magnetshroom_eyebrow.png", "start": 13089651, "end": 13090085}, {"filename": "/reanim/Magnetshroom_head1.png", "start": 13090085, "end": 13099903}, {"filename": "/reanim/Magnetshroom_head2.png", "start": 13099903, "end": 13107831}, {"filename": "/reanim/Magnetshroom_head3.png", "start": 13107831, "end": 13119009}, {"filename": "/reanim/Magnetshroom_head4.png", "start": 13119009, "end": 13131795}, {"filename": "/reanim/Magnetshroom_idle_electric1.png", "start": 13131795, "end": 13132950}, {"filename": "/reanim/Magnetshroom_idle_electric2.png", "start": 13132950, "end": 13134227}, {"filename": "/reanim/Magnetshroom_idle_electric3.png", "start": 13134227, "end": 13135407}, {"filename": "/reanim/Magnetshroom_shock1.png", "start": 13135407, "end": 13136321}, {"filename": "/reanim/Magnetshroom_shock2.png", "start": 13136321, "end": 13137227}, {"filename": "/reanim/Magnetshroom_shock3.png", "start": 13137227, "end": 13138263}, {"filename": "/reanim/Magnetshroom_spark.png", "start": 13138263, "end": 13138455}, {"filename": "/reanim/Magnetshroom_stem.png", "start": 13138455, "end": 13139507}, {"filename": "/reanim/Magnetshroom_stemcap.png", "start": 13139507, "end": 13142711}, {"filename": "/reanim/Magnetshroom_stemcap_overlay.png", "start": 13142711, "end": 13145558}, {"filename": "/reanim/Marigold_blink1.png", "start": 13145558, "end": 13146835}, {"filename": "/reanim/Marigold_blink2.png", "start": 13146835, "end": 13148042}, {"filename": "/reanim/Marigold_eyebrow1.png", "start": 13148042, "end": 13148461}, {"filename": "/reanim/Marigold_eyebrow2.png", "start": 13148461, "end": 13148814}, {"filename": "/reanim/Marigold_head.png", "start": 13148814, "end": 13152451}, {"filename": "/reanim/Marigold_mouth.png", "start": 13152451, "end": 13153391}, {"filename": "/reanim/Marigold_petals.png", "start": 13153391, "end": 13156421}, {"filename": "/reanim/Melonpult_blink1.png", "start": 13156421, "end": 13157851}, {"filename": "/reanim/Melonpult_blink2.png", "start": 13157851, "end": 13159210}, {"filename": "/reanim/Melonpult_body.png", "start": 13159210, "end": 13164690}, {"filename": "/reanim/Melonpult_eyebrow.png", "start": 13164690, "end": 13165048}, {"filename": "/reanim/Melonpult_melon.png", "start": 13165048, "end": 13170431}, {"filename": "/reanim/Melonpult_stalk.png", "start": 13170431, "end": 13172736}, {"filename": "/reanim/PeaShooter_Head.png", "start": 13172736, "end": 13179489}, {"filename": "/reanim/PeaShooter_Lips.png", "start": 13179489, "end": 13182447}, {"filename": "/reanim/PeaShooter_backleaf.png", "start": 13182447, "end": 13184236}, {"filename": "/reanim/PeaShooter_backleaf_lefttip.png", "start": 13184236, "end": 13184964}, {"filename": "/reanim/PeaShooter_backleaf_righttip.png", "start": 13184964, "end": 13185483}, {"filename": "/reanim/PeaShooter_blink1.png", "start": 13185483, "end": 13187038}, {"filename": "/reanim/PeaShooter_blink2.png", "start": 13187038, "end": 13188498}, {"filename": "/reanim/PeaShooter_eyebrow.png", "start": 13188498, "end": 13189140}, {"filename": "/reanim/PeaShooter_frontleaf.png", "start": 13189140, "end": 13192455}, {"filename": "/reanim/PeaShooter_frontleaf_lefttip.png", "start": 13192455, "end": 13193787}, {"filename": "/reanim/PeaShooter_frontleaf_righttip.png", "start": 13193787, "end": 13194872}, {"filename": "/reanim/PeaShooter_headleaf_2rdfarthest.png", "start": 13194872, "end": 13195903}, {"filename": "/reanim/PeaShooter_headleaf_3rdfarthest.png", "start": 13195903, "end": 13196846}, {"filename": "/reanim/PeaShooter_headleaf_farthest.png", "start": 13196846, "end": 13197650}, {"filename": "/reanim/PeaShooter_headleaf_nearest.png", "start": 13197650, "end": 13198824}, {"filename": "/reanim/PeaShooter_headleaf_tip_bottom.png", "start": 13198824, "end": 13199670}, {"filename": "/reanim/PeaShooter_headleaf_tip_top.png", "start": 13199670, "end": 13200339}, {"filename": "/reanim/PeaShooter_mouth.png", "start": 13200339, "end": 13203663}, {"filename": "/reanim/PeaShooter_sprout.png", "start": 13203663, "end": 13204444}, {"filename": "/reanim/PeaShooter_stalk_bottom.png", "start": 13204444, "end": 13205623}, {"filename": "/reanim/PeaShooter_stalk_top.png", "start": 13205623, "end": 13206444}, {"filename": "/reanim/Plantern_body.png", "start": 13206444, "end": 13216369}, {"filename": "/reanim/Plantern_eyes.png", "start": 13216369, "end": 13217318}, {"filename": "/reanim/Plantern_eyes2.png", "start": 13217318, "end": 13218597}, {"filename": "/reanim/Plantern_leaf1.png", "start": 13218597, "end": 13219223}, {"filename": "/reanim/Plantern_leaf2.png", "start": 13219223, "end": 13220441}, {"filename": "/reanim/Plantern_leaf3.png", "start": 13220441, "end": 13221198}, {"filename": "/reanim/Plantern_leaf4.png", "start": 13221198, "end": 13221878}, {"filename": "/reanim/Plantern_leaf5.png", "start": 13221878, "end": 13222918}, {"filename": "/reanim/Plantern_stem.png", "start": 13222918, "end": 13225178}, {"filename": "/reanim/PoolCleaner_2.png", "start": 13225178, "end": 13230687}, {"filename": "/reanim/PoolCleaner_body1.png", "start": 13230687, "end": 13236006}, {"filename": "/reanim/PoolCleaner_body2.png", "start": 13236006, "end": 13237837}, {"filename": "/reanim/PoolCleaner_bubble.png", "start": 13237837, "end": 13238859}, {"filename": "/reanim/PoolCleaner_funnel.png", "start": 13238859, "end": 13241880}, {"filename": "/reanim/PoolCleaner_funnel_overlay.png", "start": 13241880, "end": 13244409}, {"filename": "/reanim/PoolCleaner_tube.png", "start": 13244409, "end": 13245816}, {"filename": "/reanim/PoolCleaner_tubeend.png", "start": 13245816, "end": 13247057}, {"filename": "/reanim/PoolCleaner_wheel.png", "start": 13247057, "end": 13249510}, {"filename": "/reanim/PoolCleaner_whitewater1.png", "start": 13249510, "end": 13250471}, {"filename": "/reanim/PoolCleaner_whitewater2.png", "start": 13250471, "end": 13251644}, {"filename": "/reanim/PoolCleaner_whitewater3.png", "start": 13251644, "end": 13252770}, {"filename": "/reanim/Portal_Circle_center.png", "start": 13252770, "end": 13256176}, {"filename": "/reanim/Portal_Circle_glow.png", "start": 13256176, "end": 13261483}, {"filename": "/reanim/Portal_Circle_outer.png", "start": 13261483, "end": 13271346}, {"filename": "/reanim/Portal_Square_center.png", "start": 13271346, "end": 13275086}, {"filename": "/reanim/Portal_Square_glow.png", "start": 13275086, "end": 13276870}, {"filename": "/reanim/Pot_bottom.png", "start": 13276870, "end": 13278844}, {"filename": "/reanim/Pot_bottom2.png", "start": 13278844, "end": 13280361}, {"filename": "/reanim/Pot_glow.png", "start": 13280361, "end": 13284970}, {"filename": "/reanim/Pot_leaf1.png", "start": 13284970, "end": 13285500}, {"filename": "/reanim/Pot_leaf2.png", "start": 13285500, "end": 13285930}, {"filename": "/reanim/Pot_shadow.png", "start": 13285930, "end": 13287394}, {"filename": "/reanim/Pot_stem.png", "start": 13287394, "end": 13287767}, {"filename": "/reanim/Pot_top.png", "start": 13287767, "end": 13300272}, {"filename": "/reanim/Pot_top_dark.png", "start": 13300272, "end": 13309434}, {"filename": "/reanim/Pot_water_base.png", "start": 13309434, "end": 13312481}, {"filename": "/reanim/Pot_water_top.png", "start": 13312481, "end": 13328242}, {"filename": "/reanim/Pot_water_top_glow.png", "start": 13328242, "end": 13333014}, {"filename": "/reanim/PotatoMine_blink1.png", "start": 13333014, "end": 13334645}, {"filename": "/reanim/PotatoMine_blink2.png", "start": 13334645, "end": 13336081}, {"filename": "/reanim/PotatoMine_body.png", "start": 13336081, "end": 13346371}, {"filename": "/reanim/PotatoMine_eyes.png", "start": 13346371, "end": 13348179}, {"filename": "/reanim/PotatoMine_light1.png", "start": 13348179, "end": 13349852}, {"filename": "/reanim/PotatoMine_light2.png", "start": 13349852, "end": 13352617}, {"filename": "/reanim/PotatoMine_mashed.png", "start": 13352617, "end": 13370405}, {"filename": "/reanim/PotatoMine_rock1.png", "start": 13370405, "end": 13370897}, {"filename": "/reanim/PotatoMine_rock2.png", "start": 13370897, "end": 13372287}, {"filename": "/reanim/PotatoMine_rock3.png", "start": 13372287, "end": 13373125}, {"filename": "/reanim/PotatoMine_rock4.png", "start": 13373125, "end": 13374584}, {"filename": "/reanim/PotatoMine_rock5.png", "start": 13374584, "end": 13375579}, {"filename": "/reanim/PotatoMine_rock6.png", "start": 13375579, "end": 13376485}, {"filename": "/reanim/PotatoMine_stem.png", "start": 13376485, "end": 13378201}, {"filename": "/reanim/PuffShroom_blink1.png", "start": 13378201, "end": 13378965}, {"filename": "/reanim/PuffShroom_blink2.png", "start": 13378965, "end": 13379598}, {"filename": "/reanim/PuffShroom_body.png", "start": 13379598, "end": 13382190}, {"filename": "/reanim/PuffShroom_head.png", "start": 13382190, "end": 13388717}, {"filename": "/reanim/PuffShroom_stem.png", "start": 13388717, "end": 13388979}, {"filename": "/reanim/PuffShroom_tip.png", "start": 13388979, "end": 13390050}, {"filename": "/reanim/Pumpkin_back.png", "start": 13390050, "end": 13395786}, {"filename": "/reanim/Pumpkin_damage2.png", "start": 13395786, "end": 13410841}, {"filename": "/reanim/Pumpkin_damage3.png", "start": 13410841, "end": 13426377}, {"filename": "/reanim/Pumpkin_front.png", "start": 13426377, "end": 13440769}, {"filename": "/reanim/Rain_circle.png", "start": 13440769, "end": 13441816}, {"filename": "/reanim/Rain_splash1.png", "start": 13441816, "end": 13442037}, {"filename": "/reanim/Rain_splash2.png", "start": 13442037, "end": 13442573}, {"filename": "/reanim/Rain_splash3.png", "start": 13442573, "end": 13443241}, {"filename": "/reanim/Rain_splash4.png", "start": 13443241, "end": 13443716}, {"filename": "/reanim/RoofCleaner_body1.png", "start": 13443716, "end": 13451070}, {"filename": "/reanim/RoofCleaner_body2.png", "start": 13451070, "end": 13456204}, {"filename": "/reanim/RoofCleaner_body3.png", "start": 13456204, "end": 13457402}, {"filename": "/reanim/RoofCleaner_body4.png", "start": 13457402, "end": 13458509}, {"filename": "/reanim/RoofCleaner_brush1.png", "start": 13458509, "end": 13459753}, {"filename": "/reanim/RoofCleaner_brush2.png", "start": 13459753, "end": 13460994}, {"filename": "/reanim/RoofCleaner_brush3.png", "start": 13460994, "end": 13462584}, {"filename": "/reanim/RoofCleaner_brush4.png", "start": 13462584, "end": 13464018}, {"filename": "/reanim/RoofCleaner_brush5.png", "start": 13464018, "end": 13465454}, {"filename": "/reanim/RoofCleaner_hubcap.png", "start": 13465454, "end": 13466162}, {"filename": "/reanim/RoofCleaner_wheel.png", "start": 13466162, "end": 13466895}, {"filename": "/reanim/ScaredyShroom_eye1.png", "start": 13466895, "end": 13467225}, {"filename": "/reanim/ScaredyShroom_eye2.png", "start": 13467225, "end": 13467542}, {"filename": "/reanim/ScaredyShroom_eye_big.png", "start": 13467542, "end": 13467940}, {"filename": "/reanim/ScaredyShroom_eyebrow1.png", "start": 13467940, "end": 13468360}, {"filename": "/reanim/ScaredyShroom_eyebrow2.png", "start": 13468360, "end": 13468712}, {"filename": "/reanim/ScaredyShroom_head.png", "start": 13468712, "end": 13473806}, {"filename": "/reanim/ScaredyShroom_head2.png", "start": 13473806, "end": 13478705}, {"filename": "/reanim/ScaredyShroom_head_inner.png", "start": 13478705, "end": 13479851}, {"filename": "/reanim/ScaredyShroom_lips.png", "start": 13479851, "end": 13480859}, {"filename": "/reanim/ScaredyShroom_mouth.png", "start": 13480859, "end": 13481169}, {"filename": "/reanim/ScaredyShroom_stem.png", "start": 13481169, "end": 13482825}, {"filename": "/reanim/ScaredyShroom_sweat.png", "start": 13482825, "end": 13483033}, {"filename": "/reanim/SeaShroom_blink1.png", "start": 13483033, "end": 13484061}, {"filename": "/reanim/SeaShroom_blink2.png", "start": 13484061, "end": 13485093}, {"filename": "/reanim/SeaShroom_body.png", "start": 13485093, "end": 13487618}, {"filename": "/reanim/SeaShroom_eyes.png", "start": 13487618, "end": 13488743}, {"filename": "/reanim/SeaShroom_foam.png", "start": 13488743, "end": 13489289}, {"filename": "/reanim/SeaShroom_head.png", "start": 13489289, "end": 13492949}, {"filename": "/reanim/SeaShroom_lips.png", "start": 13492949, "end": 13493501}, {"filename": "/reanim/SeaShroom_mouth.png", "start": 13493501, "end": 13493843}, {"filename": "/reanim/SeaShroom_tentacles.png", "start": 13493843, "end": 13495082}, {"filename": "/reanim/SeaShroom_tentacles_zengarden.png", "start": 13495082, "end": 13497728}, {"filename": "/reanim/SelectorScreen_Adventure_button.png", "start": 13497728, "end": 13537050}, {"filename": "/reanim/SelectorScreen_Adventure_highlight.png", "start": 13537050, "end": 13577211}, {"filename": "/reanim/SelectorScreen_BG.jpg", "start": 13577211, "end": 13578452}, {"filename": "/reanim/SelectorScreen_BG_Center.jpg", "start": 13578452, "end": 13605353}, {"filename": "/reanim/SelectorScreen_BG_Center_.png", "start": 13605353, "end": 13621374}, {"filename": "/reanim/SelectorScreen_BG_Left.jpg", "start": 13621374, "end": 13643123}, {"filename": "/reanim/SelectorScreen_BG_Left_.png", "start": 13643123, "end": 13655170}, {"filename": "/reanim/SelectorScreen_BG_Right.jpg", "start": 13655170, "end": 13708024}, {"filename": "/reanim/SelectorScreen_BG_Right_.png", "start": 13708024, "end": 13718629}, {"filename": "/reanim/SelectorScreen_Challenges_button.png", "start": 13718629, "end": 13746292}, {"filename": "/reanim/SelectorScreen_Challenges_highlight.png", "start": 13746292, "end": 13774265}, {"filename": "/reanim/SelectorScreen_Cloud1.png", "start": 13774265, "end": 13791315}, {"filename": "/reanim/SelectorScreen_Cloud2.png", "start": 13791315, "end": 13803222}, {"filename": "/reanim/SelectorScreen_Cloud4.png", "start": 13803222, "end": 13812909}, {"filename": "/reanim/SelectorScreen_Cloud5.png", "start": 13812909, "end": 13832894}, {"filename": "/reanim/SelectorScreen_Cloud6.png", "start": 13832894, "end": 13835415}, {"filename": "/reanim/SelectorScreen_Cloud7.png", "start": 13835415, "end": 13842209}, {"filename": "/reanim/SelectorScreen_Flower1.png", "start": 13842209, "end": 13846052}, {"filename": "/reanim/SelectorScreen_Flower2.png", "start": 13846052, "end": 13850031}, {"filename": "/reanim/SelectorScreen_Flower3.png", "start": 13850031, "end": 13854810}, {"filename": "/reanim/SelectorScreen_Leaf1.png", "start": 13854810, "end": 13858566}, {"filename": "/reanim/SelectorScreen_Leaf2.png", "start": 13858566, "end": 13860730}, {"filename": "/reanim/SelectorScreen_Leaf3.png", "start": 13860730, "end": 13866421}, {"filename": "/reanim/SelectorScreen_Leaf4.png", "start": 13866421, "end": 13869327}, {"filename": "/reanim/SelectorScreen_Leaf5.png", "start": 13869327, "end": 13871454}, {"filename": "/reanim/SelectorScreen_Leaves.png", "start": 13871454, "end": 13894303}, {"filename": "/reanim/SelectorScreen_Shadow_Adventure.png", "start": 13894303, "end": 13898505}, {"filename": "/reanim/SelectorScreen_Shadow_Challenge.png", "start": 13898505, "end": 13902087}, {"filename": "/reanim/SelectorScreen_Shadow_StartAdventure.png", "start": 13902087, "end": 13906289}, {"filename": "/reanim/SelectorScreen_Shadow_Survival.png", "start": 13906289, "end": 13910121}, {"filename": "/reanim/SelectorScreen_Shadow_ZenGarden.png", "start": 13910121, "end": 13913510}, {"filename": "/reanim/SelectorScreen_StartAdventure_Button1.png", "start": 13913510, "end": 13948950}, {"filename": "/reanim/SelectorScreen_StartAdventure_Highlight.png", "start": 13948950, "end": 13984956}, {"filename": "/reanim/SelectorScreen_Survival_button.png", "start": 13984956, "end": 14022229}, {"filename": "/reanim/SelectorScreen_Survival_highlight.png", "start": 14022229, "end": 14061132}, {"filename": "/reanim/SelectorScreen_Vasebreaker_button.png", "start": 14061132, "end": 14091316}, {"filename": "/reanim/SelectorScreen_WoodSign1.png", "start": 14091316, "end": 14124627}, {"filename": "/reanim/SelectorScreen_WoodSign2.png", "start": 14124627, "end": 14144806}, {"filename": "/reanim/SelectorScreen_WoodSign2_press.png", "start": 14144806, "end": 14164724}, {"filename": "/reanim/SelectorScreen_WoodSign3.png", "start": 14164724, "end": 14186653}, {"filename": "/reanim/SelectorScreen_WoodSign3_press.png", "start": 14186653, "end": 14208581}, {"filename": "/reanim/SelectorScreen_almanac_key_shadow.png", "start": 14208581, "end": 14211039}, {"filename": "/reanim/SelectorScreen_almanac_shadow.png", "start": 14211039, "end": 14212278}, {"filename": "/reanim/SelectorScreen_key_shadow.png", "start": 14212278, "end": 14213928}, {"filename": "/reanim/SelectorScreen_vasebreaker_highlight.png", "start": 14213928, "end": 14245774}, {"filename": "/reanim/SlotMachine_ball.png", "start": 14245774, "end": 14249200}, {"filename": "/reanim/SlotMachine_base.png", "start": 14249200, "end": 14250100}, {"filename": "/reanim/SlotMachine_shaft.png", "start": 14250100, "end": 14253379}, {"filename": "/reanim/SnowPea_blink1.png", "start": 14253379, "end": 14254978}, {"filename": "/reanim/SnowPea_blink2.png", "start": 14254978, "end": 14256467}, {"filename": "/reanim/SnowPea_crystals1.png", "start": 14256467, "end": 14259663}, {"filename": "/reanim/SnowPea_crystals2.png", "start": 14259663, "end": 14261976}, {"filename": "/reanim/SnowPea_crystals3.png", "start": 14261976, "end": 14264998}, {"filename": "/reanim/SnowPea_head.png", "start": 14264998, "end": 14270567}, {"filename": "/reanim/SnowPea_mouth.png", "start": 14270567, "end": 14273467}, {"filename": "/reanim/SodRoll.png", "start": 14273467, "end": 14285240}, {"filename": "/reanim/SodRollCap.png", "start": 14285240, "end": 14293512}, {"filename": "/reanim/SpikeRock_body.png", "start": 14293512, "end": 14300638}, {"filename": "/reanim/SpikeRock_eyebrow.png", "start": 14300638, "end": 14301737}, {"filename": "/reanim/SpikeRock_mouth.png", "start": 14301737, "end": 14303399}, {"filename": "/reanim/SpikeRock_spike.png", "start": 14303399, "end": 14304485}, {"filename": "/reanim/Spikerock_bigspike1.png", "start": 14304485, "end": 14305756}, {"filename": "/reanim/Spikerock_bigspike2.png", "start": 14305756, "end": 14307461}, {"filename": "/reanim/Spikerock_bigspike3.png", "start": 14307461, "end": 14309041}, {"filename": "/reanim/Splitpea_head.png", "start": 14309041, "end": 14314298}, {"filename": "/reanim/Squash_body.png", "start": 14314298, "end": 14327606}, {"filename": "/reanim/Squash_eyebrows.png", "start": 14327606, "end": 14329653}, {"filename": "/reanim/Squash_eyes.png", "start": 14329653, "end": 14329780}, {"filename": "/reanim/Squash_stem.png", "start": 14329780, "end": 14330927}, {"filename": "/reanim/Starfruit_body.png", "start": 14330927, "end": 14340609}, {"filename": "/reanim/Starfruit_eyebrow.png", "start": 14340609, "end": 14340959}, {"filename": "/reanim/Starfruit_eyes1.png", "start": 14340959, "end": 14342772}, {"filename": "/reanim/Starfruit_eyes2.png", "start": 14342772, "end": 14344479}, {"filename": "/reanim/Starfruit_leaf.png", "start": 14344479, "end": 14344928}, {"filename": "/reanim/Starfruit_mouth.png", "start": 14344928, "end": 14345631}, {"filename": "/reanim/Starfruit_smile.png", "start": 14345631, "end": 14346614}, {"filename": "/reanim/Starfruit_stem.png", "start": 14346614, "end": 14347571}, {"filename": "/reanim/StartPlant.png", "start": 14347571, "end": 14351810}, {"filename": "/reanim/StartReady.png", "start": 14351810, "end": 14355345}, {"filename": "/reanim/StartSet.png", "start": 14355345, "end": 14357598}, {"filename": "/reanim/Stinky_antenna.png", "start": 14357598, "end": 14358513}, {"filename": "/reanim/Stinky_body.png", "start": 14358513, "end": 14361927}, {"filename": "/reanim/Stinky_shell.png", "start": 14361927, "end": 14367322}, {"filename": "/reanim/Stinky_tail.png", "start": 14367322, "end": 14368567}, {"filename": "/reanim/Stinky_turn1.png", "start": 14368567, "end": 14376838}, {"filename": "/reanim/Stinky_turn2.png", "start": 14376838, "end": 14384484}, {"filename": "/reanim/Stinky_turn3.png", "start": 14384484, "end": 14390633}, {"filename": "/reanim/Stinky_turn4.png", "start": 14390633, "end": 14395171}, {"filename": "/reanim/Stinky_turn5.png", "start": 14395171, "end": 14399299}, {"filename": "/reanim/Stinky_turn6.png", "start": 14399299, "end": 14405163}, {"filename": "/reanim/Stinky_turn7.png", "start": 14405163, "end": 14412573}, {"filename": "/reanim/Stinky_turn8.png", "start": 14412573, "end": 14420181}, {"filename": "/reanim/Sun1.png", "start": 14420181, "end": 14422202}, {"filename": "/reanim/Sun2.png", "start": 14422202, "end": 14425681}, {"filename": "/reanim/Sun3.png", "start": 14425681, "end": 14433536}, {"filename": "/reanim/SunFlower.swf", "start": 14433536, "end": 14433568}, {"filename": "/reanim/SunFlower_blink1.png", "start": 14433568, "end": 14434440}, {"filename": "/reanim/SunFlower_blink2.png", "start": 14434440, "end": 14435341}, {"filename": "/reanim/SunFlower_bottompetals.png", "start": 14435341, "end": 14436351}, {"filename": "/reanim/SunFlower_double_petals.png", "start": 14436351, "end": 14443155}, {"filename": "/reanim/SunFlower_head.png", "start": 14443155, "end": 14448289}, {"filename": "/reanim/SunFlower_head_sing1.png", "start": 14448289, "end": 14452398}, {"filename": "/reanim/SunFlower_head_sing2.png", "start": 14452398, "end": 14456784}, {"filename": "/reanim/SunFlower_head_sing3.png", "start": 14456784, "end": 14461057}, {"filename": "/reanim/SunFlower_head_sing4.png", "start": 14461057, "end": 14465324}, {"filename": "/reanim/SunFlower_head_sing5.png", "start": 14465324, "end": 14469410}, {"filename": "/reanim/SunFlower_head_wink.png", "start": 14469410, "end": 14473884}, {"filename": "/reanim/SunFlower_leftpetal1.png", "start": 14473884, "end": 14474449}, {"filename": "/reanim/SunFlower_leftpetal2.png", "start": 14474449, "end": 14475012}, {"filename": "/reanim/SunFlower_leftpetal3.png", "start": 14475012, "end": 14475848}, {"filename": "/reanim/SunFlower_leftpetal4.png", "start": 14475848, "end": 14476701}, {"filename": "/reanim/SunFlower_leftpetal5.png", "start": 14476701, "end": 14477436}, {"filename": "/reanim/SunFlower_leftpetal6.png", "start": 14477436, "end": 14478242}, {"filename": "/reanim/SunFlower_leftpetal7.png", "start": 14478242, "end": 14478921}, {"filename": "/reanim/SunFlower_leftpetal8.png", "start": 14478921, "end": 14479658}, {"filename": "/reanim/SunFlower_rightpetal1.png", "start": 14479658, "end": 14480184}, {"filename": "/reanim/SunFlower_rightpetal2.png", "start": 14480184, "end": 14480738}, {"filename": "/reanim/SunFlower_rightpetal3.png", "start": 14480738, "end": 14481172}, {"filename": "/reanim/SunFlower_rightpetal4.png", "start": 14481172, "end": 14481733}, {"filename": "/reanim/SunFlower_rightpetal5.png", "start": 14481733, "end": 14482242}, {"filename": "/reanim/SunFlower_rightpetal6.png", "start": 14482242, "end": 14482750}, {"filename": "/reanim/SunFlower_rightpetal7.png", "start": 14482750, "end": 14483370}, {"filename": "/reanim/SunFlower_rightpetal8.png", "start": 14483370, "end": 14483907}, {"filename": "/reanim/SunFlower_rightpetal9.png", "start": 14483907, "end": 14484464}, {"filename": "/reanim/SunFlower_toppetals.png", "start": 14484464, "end": 14485103}, {"filename": "/reanim/SunShroom_blink1.png", "start": 14485103, "end": 14486359}, {"filename": "/reanim/SunShroom_blink2.png", "start": 14486359, "end": 14487538}, {"filename": "/reanim/SunShroom_body.png", "start": 14487538, "end": 14491854}, {"filename": "/reanim/SunShroom_head.png", "start": 14491854, "end": 14499862}, {"filename": "/reanim/SunShroom_sleep.png", "start": 14499862, "end": 14501017}, {"filename": "/reanim/Tallnut_blink1.png", "start": 14501017, "end": 14504491}, {"filename": "/reanim/Tallnut_blink2.png", "start": 14504491, "end": 14507724}, {"filename": "/reanim/Tallnut_body.png", "start": 14507724, "end": 14526018}, {"filename": "/reanim/Tallnut_cracked1.png", "start": 14526018, "end": 14544773}, {"filename": "/reanim/Tallnut_cracked2.png", "start": 14544773, "end": 14564258}, {"filename": "/reanim/Tanglekelp_arm 8.png", "start": 14564258, "end": 14565010}, {"filename": "/reanim/Tanglekelp_arm1.png", "start": 14565010, "end": 14566460}, {"filename": "/reanim/Tanglekelp_arm2.png", "start": 14566460, "end": 14567056}, {"filename": "/reanim/Tanglekelp_arm3.png", "start": 14567056, "end": 14567824}, {"filename": "/reanim/Tanglekelp_arm4.png", "start": 14567824, "end": 14568757}, {"filename": "/reanim/Tanglekelp_arm5.png", "start": 14568757, "end": 14569727}, {"filename": "/reanim/Tanglekelp_arm6.png", "start": 14569727, "end": 14570554}, {"filename": "/reanim/Tanglekelp_arm7.png", "start": 14570554, "end": 14571411}, {"filename": "/reanim/Tanglekelp_blink1.png", "start": 14571411, "end": 14574303}, {"filename": "/reanim/Tanglekelp_blink2.png", "start": 14574303, "end": 14577134}, {"filename": "/reanim/Tanglekelp_body.png", "start": 14577134, "end": 14591356}, {"filename": "/reanim/Tanglekelp_body_zengarden.png", "start": 14591356, "end": 14605020}, {"filename": "/reanim/Tanglekelp_grab_back1.png", "start": 14605020, "end": 14606789}, {"filename": "/reanim/Tanglekelp_grab_back2.png", "start": 14606789, "end": 14609014}, {"filename": "/reanim/Tanglekelp_grab_back3.png", "start": 14609014, "end": 14613367}, {"filename": "/reanim/Tanglekelp_grab_back4.png", "start": 14613367, "end": 14618410}, {"filename": "/reanim/Tanglekelp_grab_front1.png", "start": 14618410, "end": 14619248}, {"filename": "/reanim/Tanglekelp_grab_front2.png", "start": 14619248, "end": 14620918}, {"filename": "/reanim/Tanglekelp_grab_front3.png", "start": 14620918, "end": 14624814}, {"filename": "/reanim/Tanglekelp_grab_front4.png", "start": 14624814, "end": 14631286}, {"filename": "/reanim/Tanglekelp_grab_front5.png", "start": 14631286, "end": 14636783}, {"filename": "/reanim/Tanglekelp_whitewater.png", "start": 14636783, "end": 14638066}, {"filename": "/reanim/Tanglekelp_whitewater1.png", "start": 14638066, "end": 14639530}, {"filename": "/reanim/Tanglekelp_whitewater2.png", "start": 14639530, "end": 14641139}, {"filename": "/reanim/Tanglekelp_whitewater3.png", "start": 14641139, "end": 14642961}, {"filename": "/reanim/ThreePeater_blink1.png", "start": 14642961, "end": 14643449}, {"filename": "/reanim/ThreePeater_blink2.png", "start": 14643449, "end": 14643934}, {"filename": "/reanim/ThreePeater_head.png", "start": 14643934, "end": 14645778}, {"filename": "/reanim/ThreePeater_headleaf1.png", "start": 14645778, "end": 14646200}, {"filename": "/reanim/ThreePeater_headleaf2.png", "start": 14646200, "end": 14646624}, {"filename": "/reanim/ThreePeater_headleaf3.png", "start": 14646624, "end": 14646945}, {"filename": "/reanim/ThreePeater_mouth.png", "start": 14646945, "end": 14648601}, {"filename": "/reanim/ThreePeater_stem1.png", "start": 14648601, "end": 14650319}, {"filename": "/reanim/ThreePeater_stem2.png", "start": 14650319, "end": 14651888}, {"filename": "/reanim/ThreePeater_stem3.png", "start": 14651888, "end": 14653535}, {"filename": "/reanim/Torchwood_body.png", "start": 14653535, "end": 14664114}, {"filename": "/reanim/Torchwood_eyes1.png", "start": 14664114, "end": 14665692}, {"filename": "/reanim/Torchwood_eyes2.png", "start": 14665692, "end": 14667183}, {"filename": "/reanim/Torchwood_fire1a.png", "start": 14667183, "end": 14670898}, {"filename": "/reanim/Torchwood_fire1b.png", "start": 14670898, "end": 14676216}, {"filename": "/reanim/Torchwood_fire1c.png", "start": 14676216, "end": 14680318}, {"filename": "/reanim/Torchwood_mouth.png", "start": 14680318, "end": 14682556}, {"filename": "/reanim/Torchwood_spark.png", "start": 14682556, "end": 14682773}, {"filename": "/reanim/TreeFood.png", "start": 14682773, "end": 14691190}, {"filename": "/reanim/TreeFood2.png", "start": 14691190, "end": 14699444}, {"filename": "/reanim/TreeFood3.png", "start": 14699444, "end": 14707640}, {"filename": "/reanim/TreeFood4.png", "start": 14707640, "end": 14716266}, {"filename": "/reanim/TwinSunflower_leaf.png", "start": 14716266, "end": 14717624}, {"filename": "/reanim/TwinSunflower_stem1.png", "start": 14717624, "end": 14719104}, {"filename": "/reanim/TwinSunflower_stem2.png", "start": 14719104, "end": 14720682}, {"filename": "/reanim/Umbrellaleaf_blink1.png", "start": 14720682, "end": 14721550}, {"filename": "/reanim/Umbrellaleaf_blink2.png", "start": 14721550, "end": 14722402}, {"filename": "/reanim/Umbrellaleaf_body.png", "start": 14722402, "end": 14725845}, {"filename": "/reanim/Umbrellaleaf_leaf1.png", "start": 14725845, "end": 14732062}, {"filename": "/reanim/Umbrellaleaf_leaf2.png", "start": 14732062, "end": 14737233}, {"filename": "/reanim/Umbrellaleaf_leaf3.png", "start": 14737233, "end": 14742479}, {"filename": "/reanim/Umbrellaleaf_leaf4.png", "start": 14742479, "end": 14745919}, {"filename": "/reanim/Umbrellaleaf_leaf5.png", "start": 14745919, "end": 14749890}, {"filename": "/reanim/Umbrellaleaf_leaf6.png", "start": 14749890, "end": 14754348}, {"filename": "/reanim/Umbrellaleaf_leaf7.png", "start": 14754348, "end": 14759084}, {"filename": "/reanim/Wallnut_blink1.png", "start": 14759084, "end": 14762719}, {"filename": "/reanim/Wallnut_blink2.png", "start": 14762719, "end": 14765991}, {"filename": "/reanim/Wallnut_body.png", "start": 14765991, "end": 14781059}, {"filename": "/reanim/Wallnut_cracked1.png", "start": 14781059, "end": 14794513}, {"filename": "/reanim/Wallnut_cracked2.png", "start": 14794513, "end": 14807040}, {"filename": "/reanim/Wallnut_twitch.png", "start": 14807040, "end": 14807938}, {"filename": "/reanim/WinterMelon_basket.png", "start": 14807938, "end": 14815749}, {"filename": "/reanim/WinterMelon_basket_overlay.png", "start": 14815749, "end": 14822048}, {"filename": "/reanim/WinterMelon_blink1.png", "start": 14822048, "end": 14823336}, {"filename": "/reanim/WinterMelon_blink2.png", "start": 14823336, "end": 14824668}, {"filename": "/reanim/WinterMelon_eyebrow.png", "start": 14824668, "end": 14825020}, {"filename": "/reanim/WinterMelon_melon.png", "start": 14825020, "end": 14830771}, {"filename": "/reanim/WinterMelon_projectile.png", "start": 14830771, "end": 14835650}, {"filename": "/reanim/WinterMelon_stalk.png", "start": 14835650, "end": 14837952}, {"filename": "/reanim/Z.png", "start": 14837952, "end": 14839037}, {"filename": "/reanim/ZenGarden-wateringcan4.png", "start": 14839037, "end": 14846364}, {"filename": "/reanim/ZenGarden_bugspray_bottle.png", "start": 14846364, "end": 14851391}, {"filename": "/reanim/ZenGarden_bugspray_spray1.png", "start": 14851391, "end": 14851843}, {"filename": "/reanim/ZenGarden_bugspray_spray2.png", "start": 14851843, "end": 14853074}, {"filename": "/reanim/ZenGarden_bugspray_spray3.png", "start": 14853074, "end": 14855208}, {"filename": "/reanim/ZenGarden_bugspray_spray4.png", "start": 14855208, "end": 14858633}, {"filename": "/reanim/ZenGarden_bugspray_trigger.png", "start": 14858633, "end": 14859798}, {"filename": "/reanim/ZenGarden_fertilize_bag1.png", "start": 14859798, "end": 14868389}, {"filename": "/reanim/ZenGarden_fertilizer_bag2.png", "start": 14868389, "end": 14877169}, {"filename": "/reanim/ZenGarden_fertilizer_bag3.png", "start": 14877169, "end": 14886061}, {"filename": "/reanim/ZenGarden_fertilizer_bag4.png", "start": 14886061, "end": 14895447}, {"filename": "/reanim/ZenGarden_fertilizer_seed1.png", "start": 14895447, "end": 14895858}, {"filename": "/reanim/ZenGarden_fertilizer_seed2.png", "start": 14895858, "end": 14896586}, {"filename": "/reanim/ZenGarden_fertilizer_seed3.png", "start": 14896586, "end": 14897786}, {"filename": "/reanim/ZenGarden_fertilizer_seed4.png", "start": 14897786, "end": 14898789}, {"filename": "/reanim/ZenGarden_fertilizer_seed5.png", "start": 14898789, "end": 14899564}, {"filename": "/reanim/ZenGarden_fertilizer_seed6.png", "start": 14899564, "end": 14900004}, {"filename": "/reanim/ZenGarden_fetilizer_seed2.png", "start": 14900004, "end": 14900732}, {"filename": "/reanim/ZenGarden_phonograph_base.png", "start": 14900732, "end": 14903133}, {"filename": "/reanim/ZenGarden_phonograph_needle.png", "start": 14903133, "end": 14903952}, {"filename": "/reanim/ZenGarden_phonograph_record.png", "start": 14903952, "end": 14905132}, {"filename": "/reanim/ZenGarden_phonograph_shaft1.png", "start": 14905132, "end": 14906267}, {"filename": "/reanim/ZenGarden_phonograph_shaft2.png", "start": 14906267, "end": 14909602}, {"filename": "/reanim/ZenGarden_wateringcan1.png", "start": 14909602, "end": 14917078}, {"filename": "/reanim/ZenGarden_wateringcan1_gold.png", "start": 14917078, "end": 14924622}, {"filename": "/reanim/ZenGarden_wateringcan2.png", "start": 14924622, "end": 14932077}, {"filename": "/reanim/ZenGarden_wateringcan2_gold.png", "start": 14932077, "end": 14939523}, {"filename": "/reanim/ZenGarden_wateringcan3.png", "start": 14939523, "end": 14946900}, {"filename": "/reanim/ZenGarden_wateringcan3_gold.png", "start": 14946900, "end": 14954304}, {"filename": "/reanim/ZenGarden_wateringcan4_gold.png", "start": 14954304, "end": 14961626}, {"filename": "/reanim/ZenGarden_wateringcan_water1.png", "start": 14961626, "end": 14961963}, {"filename": "/reanim/ZenGarden_wateringcan_water2.png", "start": 14961963, "end": 14962688}, {"filename": "/reanim/ZenGarden_wateringcan_water3.png", "start": 14962688, "end": 14964000}, {"filename": "/reanim/ZenGarden_wateringcan_water4.png", "start": 14964000, "end": 14965354}, {"filename": "/reanim/ZenGarden_wateringcan_water5.png", "start": 14965354, "end": 14966894}, {"filename": "/reanim/ZenGarden_wateringcan_water6.png", "start": 14966894, "end": 14968434}, {"filename": "/reanim/ZenGarden_wateringcan_water7.png", "start": 14968434, "end": 14969641}, {"filename": "/reanim/ZenGarden_wateringcan_water8.png", "start": 14969641, "end": 14970409}, {"filename": "/reanim/Zombie_backup_chops.png", "start": 14970409, "end": 14970898}, {"filename": "/reanim/Zombie_backup_collar_overlay.png", "start": 14970898, "end": 14971427}, {"filename": "/reanim/Zombie_backup_innerarm_lower.png", "start": 14971427, "end": 14972099}, {"filename": "/reanim/Zombie_backup_innerarm_upper.png", "start": 14972099, "end": 14973410}, {"filename": "/reanim/Zombie_backup_innerfoot.png", "start": 14973410, "end": 14975953}, {"filename": "/reanim/Zombie_backup_innerhand.png", "start": 14975953, "end": 14977512}, {"filename": "/reanim/Zombie_backup_innerhand_point.png", "start": 14977512, "end": 14978920}, {"filename": "/reanim/Zombie_backup_innerleg_lower.png", "start": 14978920, "end": 14980613}, {"filename": "/reanim/Zombie_backup_innerleg_upper.png", "start": 14980613, "end": 14981328}, {"filename": "/reanim/Zombie_backup_lowerbody.png", "start": 14981328, "end": 14983449}, {"filename": "/reanim/Zombie_backup_outerarm_lower.png", "start": 14983449, "end": 14984422}, {"filename": "/reanim/Zombie_backup_outerarm_upper.png", "start": 14984422, "end": 14985852}, {"filename": "/reanim/Zombie_backup_outerarm_upper_bone.png", "start": 14985852, "end": 14987644}, {"filename": "/reanim/Zombie_backup_outerfoot_lower.png", "start": 14987644, "end": 14989362}, {"filename": "/reanim/Zombie_backup_outerfoot_lower_overlay.png", "start": 14989362, "end": 14994328}, {"filename": "/reanim/Zombie_backup_outerfoot_upper.png", "start": 14994328, "end": 14996435}, {"filename": "/reanim/Zombie_backup_outerhand.png", "start": 14996435, "end": 14998259}, {"filename": "/reanim/Zombie_backup_outerleg_lower.png", "start": 14998259, "end": 15000207}, {"filename": "/reanim/Zombie_backup_outerleg_upper.png", "start": 15000207, "end": 15001120}, {"filename": "/reanim/Zombie_backup_stash.png", "start": 15001120, "end": 15001910}, {"filename": "/reanim/Zombie_backup_upperbody.png", "start": 15001910, "end": 15007403}, {"filename": "/reanim/Zombie_balloon_body1.png", "start": 15007403, "end": 15011969}, {"filename": "/reanim/Zombie_balloon_body2.png", "start": 15011969, "end": 15014041}, {"filename": "/reanim/Zombie_balloon_bottom.png", "start": 15014041, "end": 15014490}, {"filename": "/reanim/Zombie_balloon_hat.png", "start": 15014490, "end": 15015848}, {"filename": "/reanim/Zombie_balloon_head.png", "start": 15015848, "end": 15021445}, {"filename": "/reanim/Zombie_balloon_innerarm_lower.png", "start": 15021445, "end": 15022516}, {"filename": "/reanim/Zombie_balloon_innerarm_upper.png", "start": 15022516, "end": 15023651}, {"filename": "/reanim/Zombie_balloon_innerleg_foot.png", "start": 15023651, "end": 15025157}, {"filename": "/reanim/Zombie_balloon_innerleg_lower.png", "start": 15025157, "end": 15026570}, {"filename": "/reanim/Zombie_balloon_innerleg_upper.png", "start": 15026570, "end": 15027721}, {"filename": "/reanim/Zombie_balloon_jaw.png", "start": 15027721, "end": 15028953}, {"filename": "/reanim/Zombie_balloon_outerarm_lower.png", "start": 15028953, "end": 15030241}, {"filename": "/reanim/Zombie_balloon_outerarm_upper.png", "start": 15030241, "end": 15031712}, {"filename": "/reanim/Zombie_balloon_outerarm_upper2.png", "start": 15031712, "end": 15033492}, {"filename": "/reanim/Zombie_balloon_outerleg_FOOT.png", "start": 15033492, "end": 15035541}, {"filename": "/reanim/Zombie_balloon_outerleg_lower.png", "start": 15035541, "end": 15036869}, {"filename": "/reanim/Zombie_balloon_outerleg_upper.png", "start": 15036869, "end": 15038204}, {"filename": "/reanim/Zombie_balloon_pop1.png", "start": 15038204, "end": 15044647}, {"filename": "/reanim/Zombie_balloon_pop2.png", "start": 15044647, "end": 15047552}, {"filename": "/reanim/Zombie_balloon_propeller.png", "start": 15047552, "end": 15048897}, {"filename": "/reanim/Zombie_balloon_propeller2.png", "start": 15048897, "end": 15049979}, {"filename": "/reanim/Zombie_balloon_string.png", "start": 15049979, "end": 15050387}, {"filename": "/reanim/Zombie_balloon_top.png", "start": 15050387, "end": 15057607}, {"filename": "/reanim/Zombie_bobsled_body1.png", "start": 15057607, "end": 15061182}, {"filename": "/reanim/Zombie_bobsled_body2.png", "start": 15061182, "end": 15062643}, {"filename": "/reanim/Zombie_bobsled_innerarm_hand.png", "start": 15062643, "end": 15063905}, {"filename": "/reanim/Zombie_bobsled_innerarm_hand2.png", "start": 15063905, "end": 15064895}, {"filename": "/reanim/Zombie_bobsled_innerarm_lower.png", "start": 15064895, "end": 15065662}, {"filename": "/reanim/Zombie_bobsled_innerarm_upper.png", "start": 15065662, "end": 15066520}, {"filename": "/reanim/Zombie_bobsled_innerleg_foot.png", "start": 15066520, "end": 15068144}, {"filename": "/reanim/Zombie_bobsled_innerleg_lower.png", "start": 15068144, "end": 15069517}, {"filename": "/reanim/Zombie_bobsled_innerleg_upper.png", "start": 15069517, "end": 15070661}, {"filename": "/reanim/Zombie_bobsled_newhead.png", "start": 15070661, "end": 15076445}, {"filename": "/reanim/Zombie_bobsled_outerarm_hand.png", "start": 15076445, "end": 15077949}, {"filename": "/reanim/Zombie_bobsled_outerarm_hand2.png", "start": 15077949, "end": 15079482}, {"filename": "/reanim/Zombie_bobsled_outerarm_lower.png", "start": 15079482, "end": 15080743}, {"filename": "/reanim/Zombie_bobsled_outerarm_upper.png", "start": 15080743, "end": 15082035}, {"filename": "/reanim/Zombie_bobsled_outerarm_upper2.png", "start": 15082035, "end": 15083466}, {"filename": "/reanim/Zombie_bobsled_outerleg_foot1.png", "start": 15083466, "end": 15084581}, {"filename": "/reanim/Zombie_bobsled_outerleg_foot2.png", "start": 15084581, "end": 15085815}, {"filename": "/reanim/Zombie_bobsled_outerleg_lower.png", "start": 15085815, "end": 15087175}, {"filename": "/reanim/Zombie_bobsled_outerleg_upper.png", "start": 15087175, "end": 15088424}, {"filename": "/reanim/Zombie_body.png", "start": 15088424, "end": 15093309}, {"filename": "/reanim/Zombie_boss_RVwheel.png", "start": 15093309, "end": 15097076}, {"filename": "/reanim/Zombie_boss_antenna.png", "start": 15097076, "end": 15099401}, {"filename": "/reanim/Zombie_boss_antenna_lit.png", "start": 15099401, "end": 15102115}, {"filename": "/reanim/Zombie_boss_arm_upper2.png", "start": 15102115, "end": 15131346}, {"filename": "/reanim/Zombie_boss_eyeglow.png", "start": 15131346, "end": 15134513}, {"filename": "/reanim/Zombie_boss_eyeglow_black.png", "start": 15134513, "end": 15135783}, {"filename": "/reanim/Zombie_boss_eyeglow_blue.png", "start": 15135783, "end": 15138924}, {"filename": "/reanim/Zombie_boss_eyeglow_red.png", "start": 15138924, "end": 15142083}, {"filename": "/reanim/Zombie_boss_fireball.png", "start": 15142083, "end": 15175864}, {"filename": "/reanim/Zombie_boss_fireball_additive.png", "start": 15175864, "end": 15183724}, {"filename": "/reanim/Zombie_boss_fireball_black.png", "start": 15183724, "end": 15186911}, {"filename": "/reanim/Zombie_boss_fireball_chunks.png", "start": 15186911, "end": 15192505}, {"filename": "/reanim/Zombie_boss_fireball_multiply.png", "start": 15192505, "end": 15207455}, {"filename": "/reanim/Zombie_boss_fireball_shadow.png", "start": 15207455, "end": 15226015}, {"filename": "/reanim/Zombie_boss_fireball_superglow.png", "start": 15226015, "end": 15241827}, {"filename": "/reanim/Zombie_boss_fireball_superhilight.png", "start": 15241827, "end": 15245616}, {"filename": "/reanim/Zombie_boss_flag.png", "start": 15245616, "end": 15250971}, {"filename": "/reanim/Zombie_boss_flagpole.png", "start": 15250971, "end": 15253914}, {"filename": "/reanim/Zombie_boss_foot.png", "start": 15253914, "end": 15330076}, {"filename": "/reanim/Zombie_boss_foot_damage1.png", "start": 15330076, "end": 15408461}, {"filename": "/reanim/Zombie_boss_foot_damage2.png", "start": 15408461, "end": 15488643}, {"filename": "/reanim/Zombie_boss_head.png", "start": 15488643, "end": 15554386}, {"filename": "/reanim/Zombie_boss_head2.png", "start": 15554386, "end": 15571898}, {"filename": "/reanim/Zombie_boss_head_damage1.png", "start": 15571898, "end": 15638725}, {"filename": "/reanim/Zombie_boss_head_damage2.png", "start": 15638725, "end": 15709416}, {"filename": "/reanim/Zombie_boss_iceball.png", "start": 15709416, "end": 15728810}, {"filename": "/reanim/Zombie_boss_iceball_crystal1.png", "start": 15728810, "end": 15730163}, {"filename": "/reanim/Zombie_boss_iceball_crystal2.png", "start": 15730163, "end": 15734563}, {"filename": "/reanim/Zombie_boss_iceball_crystal3.png", "start": 15734563, "end": 15737512}, {"filename": "/reanim/Zombie_boss_iceball_grow.png", "start": 15737512, "end": 15738677}, {"filename": "/reanim/Zombie_boss_iceball_highlight.png", "start": 15738677, "end": 15750804}, {"filename": "/reanim/Zombie_boss_iceball_multiply.png", "start": 15750804, "end": 15769094}, {"filename": "/reanim/Zombie_boss_iceball_overlay.png", "start": 15769094, "end": 15807695}, {"filename": "/reanim/Zombie_boss_icefire_shadow.png", "start": 15807695, "end": 15811880}, {"filename": "/reanim/Zombie_boss_innerarm_finger.png", "start": 15811880, "end": 15822249}, {"filename": "/reanim/Zombie_boss_innerarm_fingerrope.png", "start": 15822249, "end": 15833570}, {"filename": "/reanim/Zombie_boss_innerarm_hand.png", "start": 15833570, "end": 15854785}, {"filename": "/reanim/Zombie_boss_innerarm_lower.png", "start": 15854785, "end": 15905703}, {"filename": "/reanim/Zombie_boss_innerarm_thumb1.png", "start": 15905703, "end": 15911872}, {"filename": "/reanim/Zombie_boss_innerarm_thumb2.png", "start": 15911872, "end": 15920220}, {"filename": "/reanim/Zombie_boss_innerarm_upper.png", "start": 15920220, "end": 15973505}, {"filename": "/reanim/Zombie_boss_innerjaw.png", "start": 15973505, "end": 15973970}, {"filename": "/reanim/Zombie_boss_innerleg_upper.png", "start": 15973970, "end": 16007991}, {"filename": "/reanim/Zombie_boss_jaw.png", "start": 16007991, "end": 16044250}, {"filename": "/reanim/Zombie_boss_jaw_damage1.png", "start": 16044250, "end": 16080882}, {"filename": "/reanim/Zombie_boss_jaw_damage2.png", "start": 16080882, "end": 16118211}, {"filename": "/reanim/Zombie_boss_leg_lower.png", "start": 16118211, "end": 16188675}, {"filename": "/reanim/Zombie_boss_legbits.png", "start": 16188675, "end": 16206597}, {"filename": "/reanim/Zombie_boss_lowerbody.png", "start": 16206597, "end": 16259395}, {"filename": "/reanim/Zombie_boss_mouthglow.png", "start": 16259395, "end": 16272273}, {"filename": "/reanim/Zombie_boss_mouthglow_blue.png", "start": 16272273, "end": 16285148}, {"filename": "/reanim/Zombie_boss_mouthglow_red.png", "start": 16285148, "end": 16298026}, {"filename": "/reanim/Zombie_boss_neck.jpg", "start": 16298026, "end": 16315415}, {"filename": "/reanim/Zombie_boss_neck_.png", "start": 16315415, "end": 16321694}, {"filename": "/reanim/Zombie_boss_outerarm_finger1.png", "start": 16321694, "end": 16328974}, {"filename": "/reanim/Zombie_boss_outerarm_finger2.png", "start": 16328974, "end": 16345279}, {"filename": "/reanim/Zombie_boss_outerarm_hand.png", "start": 16345279, "end": 16389484}, {"filename": "/reanim/Zombie_boss_outerarm_hand_damage1.png", "start": 16389484, "end": 16435104}, {"filename": "/reanim/Zombie_boss_outerarm_hand_damage2.png", "start": 16435104, "end": 16482644}, {"filename": "/reanim/Zombie_boss_outerarm_lower.png", "start": 16482644, "end": 16524172}, {"filename": "/reanim/Zombie_boss_outerarm_thumb1.png", "start": 16524172, "end": 16530200}, {"filename": "/reanim/Zombie_boss_outerarm_thumb2.png", "start": 16530200, "end": 16544065}, {"filename": "/reanim/Zombie_boss_outerarm_thumb_damage1.png", "start": 16544065, "end": 16557723}, {"filename": "/reanim/Zombie_boss_outerarm_thumb_damage2.png", "start": 16557723, "end": 16569799}, {"filename": "/reanim/Zombie_boss_outerarm_upper.png", "start": 16569799, "end": 16656420}, {"filename": "/reanim/Zombie_boss_outerleg_upper.png", "start": 16656420, "end": 16711554}, {"filename": "/reanim/Zombie_boss_rv.png", "start": 16711554, "end": 16779094}, {"filename": "/reanim/Zombie_boss_rv2.png", "start": 16779094, "end": 16854025}, {"filename": "/reanim/Zombie_boss_upperbody.jpg", "start": 16854025, "end": 16885369}, {"filename": "/reanim/Zombie_boss_upperbody_.png", "start": 16885369, "end": 16895229}, {"filename": "/reanim/Zombie_bossdriver_body.png", "start": 16895229, "end": 16900154}, {"filename": "/reanim/Zombie_bossdriver_brain.png", "start": 16900154, "end": 16906245}, {"filename": "/reanim/Zombie_bossdriver_face.png", "start": 16906245, "end": 16911250}, {"filename": "/reanim/Zombie_bossdriver_face2.png", "start": 16911250, "end": 16916230}, {"filename": "/reanim/Zombie_bossdriver_innerhand.png", "start": 16916230, "end": 16918786}, {"filename": "/reanim/Zombie_bossdriver_jaw.png", "start": 16918786, "end": 16921311}, {"filename": "/reanim/Zombie_bossdriver_jaw2.png", "start": 16921311, "end": 16923845}, {"filename": "/reanim/Zombie_bossdriver_lowerarm.png", "start": 16923845, "end": 16926930}, {"filename": "/reanim/Zombie_bossdriver_lowerarm2.png", "start": 16926930, "end": 16928304}, {"filename": "/reanim/Zombie_bossdriver_outerhand.png", "start": 16928304, "end": 16930507}, {"filename": "/reanim/Zombie_bossdriver_upperarm.png", "start": 16930507, "end": 16932724}, {"filename": "/reanim/Zombie_bucket1.png", "start": 16932724, "end": 16938818}, {"filename": "/reanim/Zombie_bucket2.png", "start": 16938818, "end": 16944963}, {"filename": "/reanim/Zombie_bucket3.png", "start": 16944963, "end": 16950648}, {"filename": "/reanim/Zombie_bungi_body.png", "start": 16950648, "end": 16959140}, {"filename": "/reanim/Zombie_bungi_body2.png", "start": 16959140, "end": 16966809}, {"filename": "/reanim/Zombie_bungi_foot.png", "start": 16966809, "end": 16969851}, {"filename": "/reanim/Zombie_bungi_hair.png", "start": 16969851, "end": 16973195}, {"filename": "/reanim/Zombie_bungi_hand.png", "start": 16973195, "end": 16975921}, {"filename": "/reanim/Zombie_bungi_hand2.png", "start": 16975921, "end": 16979277}, {"filename": "/reanim/Zombie_bungi_head.png", "start": 16979277, "end": 16985674}, {"filename": "/reanim/Zombie_bungi_head_scared.png", "start": 16985674, "end": 16992298}, {"filename": "/reanim/Zombie_bungi_jaw.png", "start": 16992298, "end": 16994159}, {"filename": "/reanim/Zombie_bungi_left_tatter.png", "start": 16994159, "end": 16994842}, {"filename": "/reanim/Zombie_bungi_leftarm_lower.png", "start": 16994842, "end": 16997325}, {"filename": "/reanim/Zombie_bungi_leftarm_lower2.png", "start": 16997325, "end": 17001096}, {"filename": "/reanim/Zombie_bungi_leftarm_upper.png", "start": 17001096, "end": 17003021}, {"filename": "/reanim/Zombie_bungi_leftarm_upper2.png", "start": 17003021, "end": 17005239}, {"filename": "/reanim/Zombie_bungi_leftleg_lower.png", "start": 17005239, "end": 17007977}, {"filename": "/reanim/Zombie_bungi_leftleg_tatter.png", "start": 17007977, "end": 17008699}, {"filename": "/reanim/Zombie_bungi_leftleg_upper.png", "start": 17008699, "end": 17010311}, {"filename": "/reanim/Zombie_bungi_leftshirt.png", "start": 17010311, "end": 17011980}, {"filename": "/reanim/Zombie_bungi_rightarm_cuff.png", "start": 17011980, "end": 17013235}, {"filename": "/reanim/Zombie_bungi_rightarm_lower.png", "start": 17013235, "end": 17014405}, {"filename": "/reanim/Zombie_bungi_rightarm_lower2.png", "start": 17014405, "end": 17017393}, {"filename": "/reanim/Zombie_bungi_rightarm_upper.png", "start": 17017393, "end": 17020428}, {"filename": "/reanim/Zombie_bungi_rightarm_upper2.png", "start": 17020428, "end": 17023744}, {"filename": "/reanim/Zombie_bungi_rightleg_lower.png", "start": 17023744, "end": 17025721}, {"filename": "/reanim/Zombie_bungi_rightleg_upper.png", "start": 17025721, "end": 17026735}, {"filename": "/reanim/Zombie_bungi_rightshirt.png", "start": 17026735, "end": 17028268}, {"filename": "/reanim/Zombie_bungi_tongue.png", "start": 17028268, "end": 17029309}, {"filename": "/reanim/Zombie_catapult_basket.png", "start": 17029309, "end": 17033972}, {"filename": "/reanim/Zombie_catapult_basket_overlay.png", "start": 17033972, "end": 17038886}, {"filename": "/reanim/Zombie_catapult_basketball.png", "start": 17038886, "end": 17040818}, {"filename": "/reanim/Zombie_catapult_body.png", "start": 17040818, "end": 17058555}, {"filename": "/reanim/Zombie_catapult_body_overlay1.png", "start": 17058555, "end": 17061622}, {"filename": "/reanim/Zombie_catapult_body_overlay2.png", "start": 17061622, "end": 17064612}, {"filename": "/reanim/Zombie_catapult_crank.png", "start": 17064612, "end": 17065487}, {"filename": "/reanim/Zombie_catapult_crankarm.png", "start": 17065487, "end": 17065752}, {"filename": "/reanim/Zombie_catapult_driver_body.png", "start": 17065752, "end": 17074594}, {"filename": "/reanim/Zombie_catapult_driver_hankie.png", "start": 17074594, "end": 17075701}, {"filename": "/reanim/Zombie_catapult_driver_head.png", "start": 17075701, "end": 17082655}, {"filename": "/reanim/Zombie_catapult_driver_innerarm_hand.png", "start": 17082655, "end": 17084338}, {"filename": "/reanim/Zombie_catapult_driver_innerarm_lower.png", "start": 17084338, "end": 17086260}, {"filename": "/reanim/Zombie_catapult_driver_innerarm_upper.png", "start": 17086260, "end": 17087418}, {"filename": "/reanim/Zombie_catapult_driver_innerleg_foot.png", "start": 17087418, "end": 17090141}, {"filename": "/reanim/Zombie_catapult_driver_innerleg_lower.png", "start": 17090141, "end": 17091967}, {"filename": "/reanim/Zombie_catapult_driver_innerleg_upper.png", "start": 17091967, "end": 17094411}, {"filename": "/reanim/Zombie_catapult_driver_mouth.png", "start": 17094411, "end": 17095568}, {"filename": "/reanim/Zombie_catapult_driver_outerarm_hand.png", "start": 17095568, "end": 17097407}, {"filename": "/reanim/Zombie_catapult_driver_outerarm_lower.png", "start": 17097407, "end": 17100371}, {"filename": "/reanim/Zombie_catapult_driver_outerarm_upper.png", "start": 17100371, "end": 17104341}, {"filename": "/reanim/Zombie_catapult_driver_outerleg_foot.png", "start": 17104341, "end": 17107660}, {"filename": "/reanim/Zombie_catapult_driver_outerleg_lower.png", "start": 17107660, "end": 17109953}, {"filename": "/reanim/Zombie_catapult_driver_outerleg_upper.png", "start": 17109953, "end": 17112606}, {"filename": "/reanim/Zombie_catapult_engine.png", "start": 17112606, "end": 17116178}, {"filename": "/reanim/Zombie_catapult_manhole.png", "start": 17116178, "end": 17122577}, {"filename": "/reanim/Zombie_catapult_manhole_overlay.png", "start": 17122577, "end": 17128812}, {"filename": "/reanim/Zombie_catapult_pole.png", "start": 17128812, "end": 17151263}, {"filename": "/reanim/Zombie_catapult_pole_damage.png", "start": 17151263, "end": 17170123}, {"filename": "/reanim/Zombie_catapult_pole_damage_withball.png", "start": 17170123, "end": 17189558}, {"filename": "/reanim/Zombie_catapult_pole_withball.png", "start": 17189558, "end": 17212646}, {"filename": "/reanim/Zombie_catapult_siding.png", "start": 17212646, "end": 17215779}, {"filename": "/reanim/Zombie_catapult_siding_damage.png", "start": 17215779, "end": 17219354}, {"filename": "/reanim/Zombie_catapult_spring.png", "start": 17219354, "end": 17220651}, {"filename": "/reanim/Zombie_catapult_tape.png", "start": 17220651, "end": 17221750}, {"filename": "/reanim/Zombie_charred1.png", "start": 17221750, "end": 17223956}, {"filename": "/reanim/Zombie_charred10.png", "start": 17223956, "end": 17225611}, {"filename": "/reanim/Zombie_charred2.png", "start": 17225611, "end": 17228267}, {"filename": "/reanim/Zombie_charred3.png", "start": 17228267, "end": 17230875}, {"filename": "/reanim/Zombie_charred4.png", "start": 17230875, "end": 17233723}, {"filename": "/reanim/Zombie_charred5.png", "start": 17233723, "end": 17236479}, {"filename": "/reanim/Zombie_charred6.png", "start": 17236479, "end": 17238876}, {"filename": "/reanim/Zombie_charred7.png", "start": 17238876, "end": 17240983}, {"filename": "/reanim/Zombie_charred8.png", "start": 17240983, "end": 17242693}, {"filename": "/reanim/Zombie_charred9.png", "start": 17242693, "end": 17244504}, {"filename": "/reanim/Zombie_charred_catapult1.png", "start": 17244504, "end": 17248202}, {"filename": "/reanim/Zombie_charred_catapult2.png", "start": 17248202, "end": 17254610}, {"filename": "/reanim/Zombie_charred_catapult3.png", "start": 17254610, "end": 17262399}, {"filename": "/reanim/Zombie_charred_catapult4.png", "start": 17262399, "end": 17270100}, {"filename": "/reanim/Zombie_charred_catapult5.png", "start": 17270100, "end": 17277234}, {"filename": "/reanim/Zombie_charred_catapult6.png", "start": 17277234, "end": 17282965}, {"filename": "/reanim/Zombie_charred_catapult7.png", "start": 17282965, "end": 17288375}, {"filename": "/reanim/Zombie_charred_catapult8.png", "start": 17288375, "end": 17293292}, {"filename": "/reanim/Zombie_charred_catapult9.png", "start": 17293292, "end": 17296326}, {"filename": "/reanim/Zombie_charred_catapult_blink1.png", "start": 17296326, "end": 17296939}, {"filename": "/reanim/Zombie_charred_catapult_blink2.png", "start": 17296939, "end": 17297245}, {"filename": "/reanim/Zombie_charred_catapult_head.png", "start": 17297245, "end": 17298887}, {"filename": "/reanim/Zombie_charred_diggeraxe.png", "start": 17298887, "end": 17299815}, {"filename": "/reanim/Zombie_charred_diggerblink1.png", "start": 17299815, "end": 17300379}, {"filename": "/reanim/Zombie_charred_diggerblink2.png", "start": 17300379, "end": 17300579}, {"filename": "/reanim/Zombie_charred_diggerbody1.png", "start": 17300579, "end": 17302430}, {"filename": "/reanim/Zombie_charred_diggerbody1_noaxe.png", "start": 17302430, "end": 17304252}, {"filename": "/reanim/Zombie_charred_diggerbody2.png", "start": 17304252, "end": 17306457}, {"filename": "/reanim/Zombie_charred_diggerbody2_noaxe.png", "start": 17306457, "end": 17308642}, {"filename": "/reanim/Zombie_charred_diggerbody3.png", "start": 17308642, "end": 17311223}, {"filename": "/reanim/Zombie_charred_diggerbody3_noaxe.png", "start": 17311223, "end": 17313792}, {"filename": "/reanim/Zombie_charred_diggerbody4.png", "start": 17313792, "end": 17316690}, {"filename": "/reanim/Zombie_charred_diggerbody4_noaxe.png", "start": 17316690, "end": 17319563}, {"filename": "/reanim/Zombie_charred_diggerbody5.png", "start": 17319563, "end": 17322796}, {"filename": "/reanim/Zombie_charred_diggerbody6.png", "start": 17322796, "end": 17326037}, {"filename": "/reanim/Zombie_charred_diggerbody7.png", "start": 17326037, "end": 17328764}, {"filename": "/reanim/Zombie_charred_diggerbody8.png", "start": 17328764, "end": 17331140}, {"filename": "/reanim/Zombie_charred_diggerbody9.png", "start": 17331140, "end": 17333152}, {"filename": "/reanim/Zombie_charred_diggerhead.png", "start": 17333152, "end": 17334888}, {"filename": "/reanim/Zombie_charred_eyes1.png", "start": 17334888, "end": 17336044}, {"filename": "/reanim/Zombie_charred_eyes2.png", "start": 17336044, "end": 17336604}, {"filename": "/reanim/Zombie_charred_gargantuar1.png", "start": 17336604, "end": 17339428}, {"filename": "/reanim/Zombie_charred_gargantuar10.png", "start": 17339428, "end": 17341896}, {"filename": "/reanim/Zombie_charred_gargantuar11.png", "start": 17341896, "end": 17343690}, {"filename": "/reanim/Zombie_charred_gargantuar2.png", "start": 17343690, "end": 17347036}, {"filename": "/reanim/Zombie_charred_gargantuar3.png", "start": 17347036, "end": 17350678}, {"filename": "/reanim/Zombie_charred_gargantuar4.png", "start": 17350678, "end": 17354415}, {"filename": "/reanim/Zombie_charred_gargantuar5.png", "start": 17354415, "end": 17358152}, {"filename": "/reanim/Zombie_charred_gargantuar6.png", "start": 17358152, "end": 17362004}, {"filename": "/reanim/Zombie_charred_gargantuar7.png", "start": 17362004, "end": 17365508}, {"filename": "/reanim/Zombie_charred_gargantuar8.png", "start": 17365508, "end": 17369290}, {"filename": "/reanim/Zombie_charred_gargantuar9.png", "start": 17369290, "end": 17372934}, {"filename": "/reanim/Zombie_charred_gargantuar_arm.png", "start": 17372934, "end": 17374852}, {"filename": "/reanim/Zombie_charred_gargantuar_blink1.png", "start": 17374852, "end": 17376029}, {"filename": "/reanim/Zombie_charred_gargantuar_blink2.png", "start": 17376029, "end": 17376558}, {"filename": "/reanim/Zombie_charred_gargantuar_head.png", "start": 17376558, "end": 17378155}, {"filename": "/reanim/Zombie_charred_gargantuar_impblink1.png", "start": 17378155, "end": 17378898}, {"filename": "/reanim/Zombie_charred_gargantuar_impblink2.png", "start": 17378898, "end": 17379241}, {"filename": "/reanim/Zombie_charred_gargantuar_imphead.png", "start": 17379241, "end": 17380496}, {"filename": "/reanim/Zombie_charred_head.png", "start": 17380496, "end": 17381749}, {"filename": "/reanim/Zombie_charred_impblink1.png", "start": 17381749, "end": 17382326}, {"filename": "/reanim/Zombie_charred_impblink2.png", "start": 17382326, "end": 17382577}, {"filename": "/reanim/Zombie_charred_impbody1.png", "start": 17382577, "end": 17384130}, {"filename": "/reanim/Zombie_charred_impbody2.png", "start": 17384130, "end": 17385877}, {"filename": "/reanim/Zombie_charred_impbody3.png", "start": 17385877, "end": 17387694}, {"filename": "/reanim/Zombie_charred_impbody4.png", "start": 17387694, "end": 17388822}, {"filename": "/reanim/Zombie_charred_impbody5.png", "start": 17388822, "end": 17390353}, {"filename": "/reanim/Zombie_charred_impbody6.png", "start": 17390353, "end": 17391716}, {"filename": "/reanim/Zombie_charred_imphead.png", "start": 17391716, "end": 17392887}, {"filename": "/reanim/Zombie_charred_pile1.png", "start": 17392887, "end": 17394790}, {"filename": "/reanim/Zombie_charred_pile2.png", "start": 17394790, "end": 17396621}, {"filename": "/reanim/Zombie_charred_tail.png", "start": 17396621, "end": 17397906}, {"filename": "/reanim/Zombie_charred_zamboni1.png", "start": 17397906, "end": 17399903}, {"filename": "/reanim/Zombie_charred_zamboni10.png", "start": 17399903, "end": 17403895}, {"filename": "/reanim/Zombie_charred_zamboni11.png", "start": 17403895, "end": 17406960}, {"filename": "/reanim/Zombie_charred_zamboni12.png", "start": 17406960, "end": 17410113}, {"filename": "/reanim/Zombie_charred_zamboni13.png", "start": 17410113, "end": 17412740}, {"filename": "/reanim/Zombie_charred_zamboni14.png", "start": 17412740, "end": 17414705}, {"filename": "/reanim/Zombie_charred_zamboni2.png", "start": 17414705, "end": 17417715}, {"filename": "/reanim/Zombie_charred_zamboni3.png", "start": 17417715, "end": 17422635}, {"filename": "/reanim/Zombie_charred_zamboni4.png", "start": 17422635, "end": 17428009}, {"filename": "/reanim/Zombie_charred_zamboni5.png", "start": 17428009, "end": 17434739}, {"filename": "/reanim/Zombie_charred_zamboni6 .png", "start": 17434739, "end": 17441918}, {"filename": "/reanim/Zombie_charred_zamboni6.png", "start": 17441918, "end": 17449097}, {"filename": "/reanim/Zombie_charred_zamboni7.png", "start": 17449097, "end": 17454876}, {"filename": "/reanim/Zombie_charred_zamboni8.png", "start": 17454876, "end": 17460331}, {"filename": "/reanim/Zombie_charred_zamboni9.png", "start": 17460331, "end": 17465086}, {"filename": "/reanim/Zombie_charred_zamboniblink1.png", "start": 17465086, "end": 17465715}, {"filename": "/reanim/Zombie_charred_zamboniblink2.png", "start": 17465715, "end": 17465978}, {"filename": "/reanim/Zombie_charred_zambonihead.png", "start": 17465978, "end": 17467842}, {"filename": "/reanim/Zombie_charred_zambonitail.png", "start": 17467842, "end": 17470346}, {"filename": "/reanim/Zombie_cone1.png", "start": 17470346, "end": 17474155}, {"filename": "/reanim/Zombie_cone2.png", "start": 17474155, "end": 17478764}, {"filename": "/reanim/Zombie_cone3.png", "start": 17478764, "end": 17483792}, {"filename": "/reanim/Zombie_cord.png", "start": 17483792, "end": 17484135}, {"filename": "/reanim/Zombie_dancer__head.png", "start": 17484135, "end": 17488985}, {"filename": "/reanim/Zombie_digger_body.png", "start": 17488985, "end": 17500636}, {"filename": "/reanim/Zombie_digger_dig0.png", "start": 17500636, "end": 17503522}, {"filename": "/reanim/Zombie_digger_dig1.png", "start": 17503522, "end": 17507205}, {"filename": "/reanim/Zombie_digger_dig2.png", "start": 17507205, "end": 17511095}, {"filename": "/reanim/Zombie_digger_dig3.png", "start": 17511095, "end": 17514739}, {"filename": "/reanim/Zombie_digger_dig4.png", "start": 17514739, "end": 17518146}, {"filename": "/reanim/Zombie_digger_dig5.png", "start": 17518146, "end": 17521019}, {"filename": "/reanim/Zombie_digger_dirt.png", "start": 17521019, "end": 17522053}, {"filename": "/reanim/Zombie_digger_hardhat.png", "start": 17522053, "end": 17527364}, {"filename": "/reanim/Zombie_digger_hardhat2.png", "start": 17527364, "end": 17532863}, {"filename": "/reanim/Zombie_digger_hardhat3.png", "start": 17532863, "end": 17537461}, {"filename": "/reanim/Zombie_digger_head.png", "start": 17537461, "end": 17544197}, {"filename": "/reanim/Zombie_digger_head2.png", "start": 17544197, "end": 17550903}, {"filename": "/reanim/Zombie_digger_head_eye.png", "start": 17550903, "end": 17551037}, {"filename": "/reanim/Zombie_digger_innerarm_hand.png", "start": 17551037, "end": 17552463}, {"filename": "/reanim/Zombie_digger_innerarm_lower.png", "start": 17552463, "end": 17554288}, {"filename": "/reanim/Zombie_digger_innerarm_upper.png", "start": 17554288, "end": 17556124}, {"filename": "/reanim/Zombie_digger_innerleg_foot.png", "start": 17556124, "end": 17558345}, {"filename": "/reanim/Zombie_digger_innerleg_lower.png", "start": 17558345, "end": 17560144}, {"filename": "/reanim/Zombie_digger_innerleg_upper.png", "start": 17560144, "end": 17561627}, {"filename": "/reanim/Zombie_digger_jaw.png", "start": 17561627, "end": 17562696}, {"filename": "/reanim/Zombie_digger_outerarm_hand.png", "start": 17562696, "end": 17563977}, {"filename": "/reanim/Zombie_digger_outerarm_lower.png", "start": 17563977, "end": 17566895}, {"filename": "/reanim/Zombie_digger_outerarm_upper.png", "start": 17566895, "end": 17571054}, {"filename": "/reanim/Zombie_digger_outerarm_upper2.png", "start": 17571054, "end": 17575512}, {"filename": "/reanim/Zombie_digger_outerleg_fool.png", "start": 17575512, "end": 17577354}, {"filename": "/reanim/Zombie_digger_outerleg_lower.png", "start": 17577354, "end": 17578924}, {"filename": "/reanim/Zombie_digger_outerleg_upper.png", "start": 17578924, "end": 17580779}, {"filename": "/reanim/Zombie_digger_pickaxe.png", "start": 17580779, "end": 17584672}, {"filename": "/reanim/Zombie_digger_rise2.png", "start": 17584672, "end": 17616619}, {"filename": "/reanim/Zombie_digger_rise3.png", "start": 17616619, "end": 17643917}, {"filename": "/reanim/Zombie_digger_rise4.png", "start": 17643917, "end": 17672054}, {"filename": "/reanim/Zombie_digger_rise5.png", "start": 17672054, "end": 17699946}, {"filename": "/reanim/Zombie_digger_rise6.png", "start": 17699946, "end": 17727046}, {"filename": "/reanim/Zombie_digger_rise_ground.png", "start": 17727046, "end": 17732868}, {"filename": "/reanim/Zombie_disco_chops.png", "start": 17732868, "end": 17733678}, {"filename": "/reanim/Zombie_disco_collar_overlay.png", "start": 17733678, "end": 17734487}, {"filename": "/reanim/Zombie_disco_fish.png", "start": 17734487, "end": 17735005}, {"filename": "/reanim/Zombie_disco_glasses.png", "start": 17735005, "end": 17737695}, {"filename": "/reanim/Zombie_disco_hair.png", "start": 17737695, "end": 17743838}, {"filename": "/reanim/Zombie_disco_innerarm_lower.png", "start": 17743838, "end": 17744938}, {"filename": "/reanim/Zombie_disco_innerarm_lowercuff.png", "start": 17744938, "end": 17745336}, {"filename": "/reanim/Zombie_disco_innerarm_upper.png", "start": 17745336, "end": 17746180}, {"filename": "/reanim/Zombie_disco_innerfoot.png", "start": 17746180, "end": 17749525}, {"filename": "/reanim/Zombie_disco_innerhand.png", "start": 17749525, "end": 17751001}, {"filename": "/reanim/Zombie_disco_innerhand_point.png", "start": 17751001, "end": 17752409}, {"filename": "/reanim/Zombie_disco_innerleg_lower.png", "start": 17752409, "end": 17754105}, {"filename": "/reanim/Zombie_disco_innerleg_upper.png", "start": 17754105, "end": 17755050}, {"filename": "/reanim/Zombie_disco_lowerbody.png", "start": 17755050, "end": 17757137}, {"filename": "/reanim/Zombie_disco_medalion.png", "start": 17757137, "end": 17757922}, {"filename": "/reanim/Zombie_disco_outerarm_lower.png", "start": 17757922, "end": 17759331}, {"filename": "/reanim/Zombie_disco_outerarm_upper.png", "start": 17759331, "end": 17760165}, {"filename": "/reanim/Zombie_disco_outerarm_upper_bone.png", "start": 17760165, "end": 17761423}, {"filename": "/reanim/Zombie_disco_outerfoot_lower.png", "start": 17761423, "end": 17763202}, {"filename": "/reanim/Zombie_disco_outerfoot_lower_overlay.png", "start": 17763202, "end": 17765577}, {"filename": "/reanim/Zombie_disco_outerfoot_upper.png", "start": 17765577, "end": 17767585}, {"filename": "/reanim/Zombie_disco_outerhand.png", "start": 17767585, "end": 17769181}, {"filename": "/reanim/Zombie_disco_outerhand_point.png", "start": 17769181, "end": 17770466}, {"filename": "/reanim/Zombie_disco_outerleg_lower.png", "start": 17770466, "end": 17772528}, {"filename": "/reanim/Zombie_disco_outerleg_upper.png", "start": 17772528, "end": 17773441}, {"filename": "/reanim/Zombie_disco_upperbody.png", "start": 17773441, "end": 17778566}, {"filename": "/reanim/Zombie_dolphinrider_body1.png", "start": 17778566, "end": 17782700}, {"filename": "/reanim/Zombie_dolphinrider_body2.png", "start": 17782700, "end": 17784115}, {"filename": "/reanim/Zombie_dolphinrider_dolphinbody1.png", "start": 17784115, "end": 17792526}, {"filename": "/reanim/Zombie_dolphinrider_dolphinbody2.png", "start": 17792526, "end": 17794995}, {"filename": "/reanim/Zombie_dolphinrider_dolphinfin1.png", "start": 17794995, "end": 17796319}, {"filename": "/reanim/Zombie_dolphinrider_dolphinfin2.png", "start": 17796319, "end": 17797087}, {"filename": "/reanim/Zombie_dolphinrider_dolphininwater.png", "start": 17797087, "end": 17809814}, {"filename": "/reanim/Zombie_dolphinrider_dolphinjaw.png", "start": 17809814, "end": 17811070}, {"filename": "/reanim/Zombie_dolphinrider_head.png", "start": 17811070, "end": 17816171}, {"filename": "/reanim/Zombie_dolphinrider_innerarm_hand.png", "start": 17816171, "end": 17817477}, {"filename": "/reanim/Zombie_dolphinrider_innerarm_lower.png", "start": 17817477, "end": 17818341}, {"filename": "/reanim/Zombie_dolphinrider_innerarm_upper.png", "start": 17818341, "end": 17819112}, {"filename": "/reanim/Zombie_dolphinrider_innerleg_foot.png", "start": 17819112, "end": 17820468}, {"filename": "/reanim/Zombie_dolphinrider_innerleg_lower.png", "start": 17820468, "end": 17821835}, {"filename": "/reanim/Zombie_dolphinrider_innerleg_upper.png", "start": 17821835, "end": 17823214}, {"filename": "/reanim/Zombie_dolphinrider_jaw.png", "start": 17823214, "end": 17824809}, {"filename": "/reanim/Zombie_dolphinrider_outerarm_hand.png", "start": 17824809, "end": 17826338}, {"filename": "/reanim/Zombie_dolphinrider_outerarm_lower.png", "start": 17826338, "end": 17827410}, {"filename": "/reanim/Zombie_dolphinrider_outerarm_upper.png", "start": 17827410, "end": 17828769}, {"filename": "/reanim/Zombie_dolphinrider_outerarm_upper2.png", "start": 17828769, "end": 17830040}, {"filename": "/reanim/Zombie_dolphinrider_outerleg_foot1.png", "start": 17830040, "end": 17831236}, {"filename": "/reanim/Zombie_dolphinrider_outerleg_foot2.png", "start": 17831236, "end": 17832243}, {"filename": "/reanim/Zombie_dolphinrider_outerleg_lower.png", "start": 17832243, "end": 17833360}, {"filename": "/reanim/Zombie_dolphinrider_outerleg_upper.png", "start": 17833360, "end": 17834703}, {"filename": "/reanim/Zombie_dolphinrider_watershadow.png", "start": 17834703, "end": 17835952}, {"filename": "/reanim/Zombie_dolphinrider_whitewater1.png", "start": 17835952, "end": 17837936}, {"filename": "/reanim/Zombie_dolphinrider_whitewater2.png", "start": 17837936, "end": 17840054}, {"filename": "/reanim/Zombie_dolphinrider_whitewater3.png", "start": 17840054, "end": 17841961}, {"filename": "/reanim/Zombie_duckytube.png", "start": 17841961, "end": 17850751}, {"filename": "/reanim/Zombie_duckytube_inwater.png", "start": 17850751, "end": 17860232}, {"filename": "/reanim/Zombie_duckytube_whole.png", "start": 17860232, "end": 17870187}, {"filename": "/reanim/Zombie_duckytubehead.png", "start": 17870187, "end": 17874352}, {"filename": "/reanim/Zombie_eye.png", "start": 17874352, "end": 17875597}, {"filename": "/reanim/Zombie_flag1.png", "start": 17875597, "end": 17882584}, {"filename": "/reanim/Zombie_flag3.png", "start": 17882584, "end": 17890093}, {"filename": "/reanim/Zombie_flaghand.png", "start": 17890093, "end": 17891501}, {"filename": "/reanim/Zombie_flagpole.png", "start": 17891501, "end": 17893868}, {"filename": "/reanim/Zombie_football_head.png", "start": 17893868, "end": 17899017}, {"filename": "/reanim/Zombie_football_helmet.png", "start": 17899017, "end": 17907231}, {"filename": "/reanim/Zombie_football_helmet2.png", "start": 17907231, "end": 17915877}, {"filename": "/reanim/Zombie_football_helmet3.png", "start": 17915877, "end": 17924964}, {"filename": "/reanim/Zombie_football_leftarm_eatinghand.png", "start": 17924964, "end": 17926953}, {"filename": "/reanim/Zombie_football_leftarm_eatinglower.png", "start": 17926953, "end": 17928086}, {"filename": "/reanim/Zombie_football_leftarm_hand.png", "start": 17928086, "end": 17930232}, {"filename": "/reanim/Zombie_football_leftarm_lower.png", "start": 17930232, "end": 17931365}, {"filename": "/reanim/Zombie_football_leftleg_foot.png", "start": 17931365, "end": 17933144}, {"filename": "/reanim/Zombie_football_leftleg_lower.png", "start": 17933144, "end": 17934364}, {"filename": "/reanim/Zombie_football_leftleg_upper.png", "start": 17934364, "end": 17936479}, {"filename": "/reanim/Zombie_football_lowerbody.png", "start": 17936479, "end": 17938778}, {"filename": "/reanim/Zombie_football_outerarm_eatinghand.png", "start": 17938778, "end": 17940600}, {"filename": "/reanim/Zombie_football_rightleg_foot.png", "start": 17940600, "end": 17942740}, {"filename": "/reanim/Zombie_football_rightleg_lower.png", "start": 17942740, "end": 17943840}, {"filename": "/reanim/Zombie_football_rightleg_upper.png", "start": 17943840, "end": 17945495}, {"filename": "/reanim/Zombie_football_upperbody.png", "start": 17945495, "end": 17957664}, {"filename": "/reanim/Zombie_football_upperbody2.png", "start": 17957664, "end": 17963307}, {"filename": "/reanim/Zombie_football_upperbody3.png", "start": 17963307, "end": 17968723}, {"filename": "/reanim/Zombie_gargantuar_body1.png", "start": 17968723, "end": 17988262}, {"filename": "/reanim/Zombie_gargantuar_body1_2.png", "start": 17988262, "end": 18008549}, {"filename": "/reanim/Zombie_gargantuar_body1_3.png", "start": 18008549, "end": 18028909}, {"filename": "/reanim/Zombie_gargantuar_body2.png", "start": 18028909, "end": 18031206}, {"filename": "/reanim/Zombie_gargantuar_duckxing.png", "start": 18031206, "end": 18044040}, {"filename": "/reanim/Zombie_gargantuar_foot.png", "start": 18044040, "end": 18047129}, {"filename": "/reanim/Zombie_gargantuar_foot2.png", "start": 18047129, "end": 18050486}, {"filename": "/reanim/Zombie_gargantuar_head.png", "start": 18050486, "end": 18057641}, {"filename": "/reanim/Zombie_gargantuar_head2.png", "start": 18057641, "end": 18064748}, {"filename": "/reanim/Zombie_gargantuar_head2_redeye.png", "start": 18064748, "end": 18072494}, {"filename": "/reanim/Zombie_gargantuar_head_redeye.png", "start": 18072494, "end": 18080118}, {"filename": "/reanim/Zombie_gargantuar_innerarm_hand.png", "start": 18080118, "end": 18083488}, {"filename": "/reanim/Zombie_gargantuar_innerarm_lower.png", "start": 18083488, "end": 18087243}, {"filename": "/reanim/Zombie_gargantuar_innerarm_thumb.png", "start": 18087243, "end": 18088697}, {"filename": "/reanim/Zombie_gargantuar_innerarm_upper.png", "start": 18088697, "end": 18093370}, {"filename": "/reanim/Zombie_gargantuar_innerleg_lower.png", "start": 18093370, "end": 18096724}, {"filename": "/reanim/Zombie_gargantuar_innerleg_upper.png", "start": 18096724, "end": 18099223}, {"filename": "/reanim/Zombie_gargantuar_jaw.png", "start": 18099223, "end": 18101285}, {"filename": "/reanim/Zombie_gargantuar_outerarm_hand.png", "start": 18101285, "end": 18104933}, {"filename": "/reanim/Zombie_gargantuar_outerarm_lower.png", "start": 18104933, "end": 18110703}, {"filename": "/reanim/Zombie_gargantuar_outerarm_lower2.png", "start": 18110703, "end": 18117093}, {"filename": "/reanim/Zombie_gargantuar_outerarm_upper.png", "start": 18117093, "end": 18122079}, {"filename": "/reanim/Zombie_gargantuar_outerleg_lower.png", "start": 18122079, "end": 18125305}, {"filename": "/reanim/Zombie_gargantuar_outerleg_upper.png", "start": 18125305, "end": 18127689}, {"filename": "/reanim/Zombie_gargantuar_rope.png", "start": 18127689, "end": 18135792}, {"filename": "/reanim/Zombie_gargantuar_telephonepole.png", "start": 18135792, "end": 18160059}, {"filename": "/reanim/Zombie_gargantuar_trashcan1.png", "start": 18160059, "end": 18164160}, {"filename": "/reanim/Zombie_gargantuar_trashcan2.png", "start": 18164160, "end": 18165828}, {"filename": "/reanim/Zombie_gargantuar_whiterope.png", "start": 18165828, "end": 18166805}, {"filename": "/reanim/Zombie_gargantuar_zombie.png", "start": 18166805, "end": 18180968}, {"filename": "/reanim/Zombie_glasses.png", "start": 18180968, "end": 18182135}, {"filename": "/reanim/Zombie_hair.png", "start": 18182135, "end": 18185430}, {"filename": "/reanim/Zombie_hand_arm.png", "start": 18185430, "end": 18195042}, {"filename": "/reanim/Zombie_hand_finger1_1.png", "start": 18195042, "end": 18201260}, {"filename": "/reanim/Zombie_hand_finger1_2.png", "start": 18201260, "end": 18206592}, {"filename": "/reanim/Zombie_hand_finger2_1.png", "start": 18206592, "end": 18215573}, {"filename": "/reanim/Zombie_hand_finger2_2.png", "start": 18215573, "end": 18220655}, {"filename": "/reanim/Zombie_hand_finger3_1.png", "start": 18220655, "end": 18226817}, {"filename": "/reanim/Zombie_hand_finger3_2.png", "start": 18226817, "end": 18231782}, {"filename": "/reanim/Zombie_hand_finger4_1.png", "start": 18231782, "end": 18235229}, {"filename": "/reanim/Zombie_hand_finger4_2.png", "start": 18235229, "end": 18240506}, {"filename": "/reanim/Zombie_hand_hand.png", "start": 18240506, "end": 18250969}, {"filename": "/reanim/Zombie_hand_overlay.png", "start": 18250969, "end": 18256537}, {"filename": "/reanim/Zombie_hand_rock 7.png", "start": 18256537, "end": 18259317}, {"filename": "/reanim/Zombie_hand_rock1.png", "start": 18259317, "end": 18264148}, {"filename": "/reanim/Zombie_hand_rock2.png", "start": 18264148, "end": 18267456}, {"filename": "/reanim/Zombie_hand_rock3.png", "start": 18267456, "end": 18271801}, {"filename": "/reanim/Zombie_hand_rock4.png", "start": 18271801, "end": 18276226}, {"filename": "/reanim/Zombie_hand_rock5.png", "start": 18276226, "end": 18279988}, {"filename": "/reanim/Zombie_hand_rock6.png", "start": 18279988, "end": 18282906}, {"filename": "/reanim/Zombie_head.png", "start": 18282906, "end": 18287761}, {"filename": "/reanim/Zombie_head2.png", "start": 18287761, "end": 18292523}, {"filename": "/reanim/Zombie_head_grossout.png", "start": 18292523, "end": 18299029}, {"filename": "/reanim/Zombie_head_sunglasses1.png", "start": 18299029, "end": 18305263}, {"filename": "/reanim/Zombie_head_sunglasses2.png", "start": 18305263, "end": 18311630}, {"filename": "/reanim/Zombie_head_sunglasses3.png", "start": 18311630, "end": 18317996}, {"filename": "/reanim/Zombie_head_sunglasses4.png", "start": 18317996, "end": 18324366}, {"filename": "/reanim/Zombie_headdead.png", "start": 18324366, "end": 18329928}, {"filename": "/reanim/Zombie_imp_arm1.png", "start": 18329928, "end": 18330551}, {"filename": "/reanim/Zombie_imp_arm1_bone.png", "start": 18330551, "end": 18331175}, {"filename": "/reanim/Zombie_imp_arm2.png", "start": 18331175, "end": 18332025}, {"filename": "/reanim/Zombie_imp_body1.png", "start": 18332025, "end": 18335078}, {"filename": "/reanim/Zombie_imp_body2.png", "start": 18335078, "end": 18336275}, {"filename": "/reanim/Zombie_imp_body3.png", "start": 18336275, "end": 18337254}, {"filename": "/reanim/Zombie_imp_body4.png", "start": 18337254, "end": 18337982}, {"filename": "/reanim/Zombie_imp_head.png", "start": 18337982, "end": 18341465}, {"filename": "/reanim/Zombie_imp_innerleg_foot.png", "start": 18341465, "end": 18341879}, {"filename": "/reanim/Zombie_imp_innerleg_lower.png", "start": 18341879, "end": 18342284}, {"filename": "/reanim/Zombie_imp_innerleg_upper.png", "start": 18342284, "end": 18342872}, {"filename": "/reanim/Zombie_imp_jaw.png", "start": 18342872, "end": 18344315}, {"filename": "/reanim/Zombie_imp_outerleg_foot.png", "start": 18344315, "end": 18344927}, {"filename": "/reanim/Zombie_imp_outerleg_lower.png", "start": 18344927, "end": 18345476}, {"filename": "/reanim/Zombie_imp_outerleg_upper.png", "start": 18345476, "end": 18346050}, {"filename": "/reanim/Zombie_innerarm_hand.png", "start": 18346050, "end": 18347339}, {"filename": "/reanim/Zombie_innerarm_lower.png", "start": 18347339, "end": 18348690}, {"filename": "/reanim/Zombie_innerarm_screendoor.png", "start": 18348690, "end": 18350468}, {"filename": "/reanim/Zombie_innerarm_screendoor_hand.png", "start": 18350468, "end": 18351370}, {"filename": "/reanim/Zombie_innerarm_upper.png", "start": 18351370, "end": 18352473}, {"filename": "/reanim/Zombie_innerleg_foot.png", "start": 18352473, "end": 18353600}, {"filename": "/reanim/Zombie_innerleg_lower.png", "start": 18353600, "end": 18355624}, {"filename": "/reanim/Zombie_innerleg_upper.png", "start": 18355624, "end": 18356597}, {"filename": "/reanim/Zombie_jackbox_belt.png", "start": 18356597, "end": 18357694}, {"filename": "/reanim/Zombie_jackbox_body1.png", "start": 18357694, "end": 18368061}, {"filename": "/reanim/Zombie_jackbox_body2.png", "start": 18368061, "end": 18371375}, {"filename": "/reanim/Zombie_jackbox_box.png", "start": 18371375, "end": 18377595}, {"filename": "/reanim/Zombie_jackbox_box2.png", "start": 18377595, "end": 18379011}, {"filename": "/reanim/Zombie_jackbox_clownhead.png", "start": 18379011, "end": 18385178}, {"filename": "/reanim/Zombie_jackbox_clownneck.png", "start": 18385178, "end": 18386306}, {"filename": "/reanim/Zombie_jackbox_handle.png", "start": 18386306, "end": 18387065}, {"filename": "/reanim/Zombie_jackbox_head.png", "start": 18387065, "end": 18393797}, {"filename": "/reanim/Zombie_jackbox_head2.png", "start": 18393797, "end": 18400400}, {"filename": "/reanim/Zombie_jackbox_innerarm_lower.png", "start": 18400400, "end": 18403746}, {"filename": "/reanim/Zombie_jackbox_innerarm_upper.png", "start": 18403746, "end": 18405819}, {"filename": "/reanim/Zombie_jackbox_innerleg_foot.png", "start": 18405819, "end": 18408366}, {"filename": "/reanim/Zombie_jackbox_innerleg_lower.png", "start": 18408366, "end": 18411518}, {"filename": "/reanim/Zombie_jackbox_innerleg_upper.png", "start": 18411518, "end": 18413110}, {"filename": "/reanim/Zombie_jackbox_jaw.png", "start": 18413110, "end": 18414260}, {"filename": "/reanim/Zombie_jackbox_outerarm_lower.png", "start": 18414260, "end": 18418853}, {"filename": "/reanim/Zombie_jackbox_outerarm_lower2.png", "start": 18418853, "end": 18422838}, {"filename": "/reanim/Zombie_jackbox_outerarm_upper.png", "start": 18422838, "end": 18424191}, {"filename": "/reanim/Zombie_jackbox_outerleg_foot.png", "start": 18424191, "end": 18426622}, {"filename": "/reanim/Zombie_jackbox_outerleg_lower.png", "start": 18426622, "end": 18429982}, {"filename": "/reanim/Zombie_jackbox_outerleg_upper.png", "start": 18429982, "end": 18431598}, {"filename": "/reanim/Zombie_jackbox_twitch.png", "start": 18431598, "end": 18432441}, {"filename": "/reanim/Zombie_jaw.png", "start": 18432441, "end": 18433763}, {"filename": "/reanim/Zombie_ladder_1.png", "start": 18433763, "end": 18441970}, {"filename": "/reanim/Zombie_ladder_1_damage1.png", "start": 18441970, "end": 18450447}, {"filename": "/reanim/Zombie_ladder_1_damage2.png", "start": 18450447, "end": 18459165}, {"filename": "/reanim/Zombie_ladder_2.png", "start": 18459165, "end": 18469091}, {"filename": "/reanim/Zombie_ladder_3.png", "start": 18469091, "end": 18473984}, {"filename": "/reanim/Zombie_ladder_4.png", "start": 18473984, "end": 18483847}, {"filename": "/reanim/Zombie_ladder_5.png", "start": 18483847, "end": 18493255}, {"filename": "/reanim/Zombie_ladder_body.png", "start": 18493255, "end": 18498679}, {"filename": "/reanim/Zombie_ladder_body2.png", "start": 18498679, "end": 18500725}, {"filename": "/reanim/Zombie_ladder_hammer.png", "start": 18500725, "end": 18503480}, {"filename": "/reanim/Zombie_ladder_head.png", "start": 18503480, "end": 18509500}, {"filename": "/reanim/Zombie_ladder_innerarm_hand.png", "start": 18509500, "end": 18510402}, {"filename": "/reanim/Zombie_ladder_innerarm_lower.png", "start": 18510402, "end": 18511561}, {"filename": "/reanim/Zombie_ladder_innerarm_upper.png", "start": 18511561, "end": 18512857}, {"filename": "/reanim/Zombie_ladder_innerleg_foot.png", "start": 18512857, "end": 18514401}, {"filename": "/reanim/Zombie_ladder_innerleg_lower.png", "start": 18514401, "end": 18516262}, {"filename": "/reanim/Zombie_ladder_innerleg_upper.png", "start": 18516262, "end": 18517455}, {"filename": "/reanim/Zombie_ladder_jaw.png", "start": 18517455, "end": 18518496}, {"filename": "/reanim/Zombie_ladder_outerarm_hand2.png", "start": 18518496, "end": 18519857}, {"filename": "/reanim/Zombie_ladder_outerarm_lower.png", "start": 18519857, "end": 18521673}, {"filename": "/reanim/Zombie_ladder_outerarm_upper.png", "start": 18521673, "end": 18523286}, {"filename": "/reanim/Zombie_ladder_outerarm_upper2.png", "start": 18523286, "end": 18525102}, {"filename": "/reanim/Zombie_ladder_outerleg_lower.png", "start": 18525102, "end": 18526821}, {"filename": "/reanim/Zombie_ladder_outerleg_upper.png", "start": 18526821, "end": 18528210}, {"filename": "/reanim/Zombie_mustache1.png", "start": 18528210, "end": 18529477}, {"filename": "/reanim/Zombie_mustache2.png", "start": 18529477, "end": 18531049}, {"filename": "/reanim/Zombie_mustache3.png", "start": 18531049, "end": 18532217}, {"filename": "/reanim/Zombie_neck.png", "start": 18532217, "end": 18533098}, {"filename": "/reanim/Zombie_outerarm_hand.png", "start": 18533098, "end": 18534869}, {"filename": "/reanim/Zombie_outerarm_hand2.png", "start": 18534869, "end": 18536721}, {"filename": "/reanim/Zombie_outerarm_lower.png", "start": 18536721, "end": 18538023}, {"filename": "/reanim/Zombie_outerarm_screendoor.png", "start": 18538023, "end": 18541926}, {"filename": "/reanim/Zombie_outerarm_upper.png", "start": 18541926, "end": 18542981}, {"filename": "/reanim/Zombie_outerarm_upper2.png", "start": 18542981, "end": 18544220}, {"filename": "/reanim/Zombie_outerleg_foot.png", "start": 18544220, "end": 18545950}, {"filename": "/reanim/Zombie_outerleg_lower.png", "start": 18545950, "end": 18547591}, {"filename": "/reanim/Zombie_outerleg_upper.png", "start": 18547591, "end": 18549090}, {"filename": "/reanim/Zombie_paper_body.png", "start": 18549090, "end": 18554536}, {"filename": "/reanim/Zombie_paper_glasses.png", "start": 18554536, "end": 18556008}, {"filename": "/reanim/Zombie_paper_hairpiece.png", "start": 18556008, "end": 18557433}, {"filename": "/reanim/Zombie_paper_hands.png", "start": 18557433, "end": 18565365}, {"filename": "/reanim/Zombie_paper_hands2.png", "start": 18565365, "end": 18566744}, {"filename": "/reanim/Zombie_paper_hands3.png", "start": 18566744, "end": 18568802}, {"filename": "/reanim/Zombie_paper_head_look.png", "start": 18568802, "end": 18573632}, {"filename": "/reanim/Zombie_paper_leftarm_lower.png", "start": 18573632, "end": 18576579}, {"filename": "/reanim/Zombie_paper_leftarm_upper.png", "start": 18576579, "end": 18578279}, {"filename": "/reanim/Zombie_paper_leftarm_upper2.png", "start": 18578279, "end": 18580101}, {"filename": "/reanim/Zombie_paper_leftfoot.png", "start": 18580101, "end": 18582331}, {"filename": "/reanim/Zombie_paper_leftleg_lower.png", "start": 18582331, "end": 18583814}, {"filename": "/reanim/Zombie_paper_leftleg_upper.png", "start": 18583814, "end": 18584214}, {"filename": "/reanim/Zombie_paper_lowerbody1.png", "start": 18584214, "end": 18588871}, {"filename": "/reanim/Zombie_paper_lowerbody2.png", "start": 18588871, "end": 18590220}, {"filename": "/reanim/Zombie_paper_madhead.png", "start": 18590220, "end": 18595119}, {"filename": "/reanim/Zombie_paper_paper1.png", "start": 18595119, "end": 18605530}, {"filename": "/reanim/Zombie_paper_paper2.png", "start": 18605530, "end": 18616213}, {"filename": "/reanim/Zombie_paper_paper3.png", "start": 18616213, "end": 18627041}, {"filename": "/reanim/Zombie_paper_rightarm_lower.png", "start": 18627041, "end": 18629275}, {"filename": "/reanim/Zombie_paper_rightarm_upper.png", "start": 18629275, "end": 18630944}, {"filename": "/reanim/Zombie_paper_rightfoot.png", "start": 18630944, "end": 18632669}, {"filename": "/reanim/Zombie_paper_rightleg_lower.png", "start": 18632669, "end": 18633991}, {"filename": "/reanim/Zombie_paper_rightleg_upper.png", "start": 18633991, "end": 18634826}, {"filename": "/reanim/Zombie_pogo_body.png", "start": 18634826, "end": 18639213}, {"filename": "/reanim/Zombie_pogo_hair.png", "start": 18639213, "end": 18641774}, {"filename": "/reanim/Zombie_pogo_head.png", "start": 18641774, "end": 18647703}, {"filename": "/reanim/Zombie_pogo_innerarm_lower.png", "start": 18647703, "end": 18649032}, {"filename": "/reanim/Zombie_pogo_innerarm_upper.png", "start": 18649032, "end": 18650120}, {"filename": "/reanim/Zombie_pogo_innerleg_foot.png", "start": 18650120, "end": 18651555}, {"filename": "/reanim/Zombie_pogo_innerleg_lower.png", "start": 18651555, "end": 18653862}, {"filename": "/reanim/Zombie_pogo_innerleg_upper.png", "start": 18653862, "end": 18655239}, {"filename": "/reanim/Zombie_pogo_jaw.png", "start": 18655239, "end": 18656707}, {"filename": "/reanim/Zombie_pogo_outerarm_lower.png", "start": 18656707, "end": 18658001}, {"filename": "/reanim/Zombie_pogo_outerarm_upper.png", "start": 18658001, "end": 18659273}, {"filename": "/reanim/Zombie_pogo_outerarm_upper2.png", "start": 18659273, "end": 18660552}, {"filename": "/reanim/Zombie_pogo_outerleg_foot.png", "start": 18660552, "end": 18662503}, {"filename": "/reanim/Zombie_pogo_outerleg_lower.png", "start": 18662503, "end": 18664359}, {"filename": "/reanim/Zombie_pogo_outerleg_upper.png", "start": 18664359, "end": 18666197}, {"filename": "/reanim/Zombie_pogo_stick.png", "start": 18666197, "end": 18667673}, {"filename": "/reanim/Zombie_pogo_stick2.png", "start": 18667673, "end": 18669691}, {"filename": "/reanim/Zombie_pogo_stick2damage1.png", "start": 18669691, "end": 18671857}, {"filename": "/reanim/Zombie_pogo_stick2damage2.png", "start": 18671857, "end": 18674269}, {"filename": "/reanim/Zombie_pogo_stick3.png", "start": 18674269, "end": 18674989}, {"filename": "/reanim/Zombie_pogo_stickdamage1.png", "start": 18674989, "end": 18676461}, {"filename": "/reanim/Zombie_pogo_stickdamage2.png", "start": 18676461, "end": 18678058}, {"filename": "/reanim/Zombie_pogo_stickhands.png", "start": 18678058, "end": 18680458}, {"filename": "/reanim/Zombie_pogo_stickhands2.png", "start": 18680458, "end": 18683131}, {"filename": "/reanim/Zombie_polevaulter_body1.png", "start": 18683131, "end": 18689258}, {"filename": "/reanim/Zombie_polevaulter_body2.png", "start": 18689258, "end": 18691905}, {"filename": "/reanim/Zombie_polevaulter_hair.png", "start": 18691905, "end": 18695886}, {"filename": "/reanim/Zombie_polevaulter_innerarm_lower.png", "start": 18695886, "end": 18697012}, {"filename": "/reanim/Zombie_polevaulter_innerarm_upper.png", "start": 18697012, "end": 18697870}, {"filename": "/reanim/Zombie_polevaulter_innerhand.png", "start": 18697870, "end": 18699270}, {"filename": "/reanim/Zombie_polevaulter_innerleg_foot.png", "start": 18699270, "end": 18700684}, {"filename": "/reanim/Zombie_polevaulter_innerleg_lower.png", "start": 18700684, "end": 18702020}, {"filename": "/reanim/Zombie_polevaulter_innerleg_toe.png", "start": 18702020, "end": 18703604}, {"filename": "/reanim/Zombie_polevaulter_innerleg_upper.png", "start": 18703604, "end": 18704350}, {"filename": "/reanim/Zombie_polevaulter_outerarm_lower.png", "start": 18704350, "end": 18706509}, {"filename": "/reanim/Zombie_polevaulter_outerarm_upper.png", "start": 18706509, "end": 18707579}, {"filename": "/reanim/Zombie_polevaulter_outerarm_upper2.png", "start": 18707579, "end": 18708668}, {"filename": "/reanim/Zombie_polevaulter_outerleg_foot.png", "start": 18708668, "end": 18710464}, {"filename": "/reanim/Zombie_polevaulter_outerleg_lower.png", "start": 18710464, "end": 18711883}, {"filename": "/reanim/Zombie_polevaulter_outerleg_toe.png", "start": 18711883, "end": 18713474}, {"filename": "/reanim/Zombie_polevaulter_outerleg_upper.png", "start": 18713474, "end": 18714141}, {"filename": "/reanim/Zombie_polevaulter_pole.png", "start": 18714141, "end": 18715571}, {"filename": "/reanim/Zombie_polevaulter_pole2.png", "start": 18715571, "end": 18716625}, {"filename": "/reanim/Zombie_pupils.png", "start": 18716625, "end": 18716818}, {"filename": "/reanim/Zombie_questionmark.png", "start": 18716818, "end": 18717404}, {"filename": "/reanim/Zombie_screendoor1.png", "start": 18717404, "end": 18734655}, {"filename": "/reanim/Zombie_screendoor2.png", "start": 18734655, "end": 18752300}, {"filename": "/reanim/Zombie_screendoor3.png", "start": 18752300, "end": 18769065}, {"filename": "/reanim/Zombie_snorkle_body1.png", "start": 18769065, "end": 18774192}, {"filename": "/reanim/Zombie_snorkle_body2.png", "start": 18774192, "end": 18776129}, {"filename": "/reanim/Zombie_snorkle_head.png", "start": 18776129, "end": 18783302}, {"filename": "/reanim/Zombie_snorkle_head3.png", "start": 18783302, "end": 18789575}, {"filename": "/reanim/Zombie_snorkle_head4.png", "start": 18789575, "end": 18795556}, {"filename": "/reanim/Zombie_snorkle_head_jaw.png", "start": 18795556, "end": 18797038}, {"filename": "/reanim/Zombie_snorkle_headlips.png", "start": 18797038, "end": 18798218}, {"filename": "/reanim/Zombie_snorkle_headwater.png", "start": 18798218, "end": 18805397}, {"filename": "/reanim/Zombie_snorkle_innerarm_hand.png", "start": 18805397, "end": 18806743}, {"filename": "/reanim/Zombie_snorkle_innerarm_lower.png", "start": 18806743, "end": 18807837}, {"filename": "/reanim/Zombie_snorkle_innerarm_upper.png", "start": 18807837, "end": 18809527}, {"filename": "/reanim/Zombie_snorkle_innerleg_foot.png", "start": 18809527, "end": 18810897}, {"filename": "/reanim/Zombie_snorkle_innerleg_lower.png", "start": 18810897, "end": 18812103}, {"filename": "/reanim/Zombie_snorkle_innerleg_upper.png", "start": 18812103, "end": 18813478}, {"filename": "/reanim/Zombie_snorkle_outerarm_lower.png", "start": 18813478, "end": 18814948}, {"filename": "/reanim/Zombie_snorkle_outerarm_upper.png", "start": 18814948, "end": 18817832}, {"filename": "/reanim/Zombie_snorkle_outerarm_upper2.png", "start": 18817832, "end": 18820773}, {"filename": "/reanim/Zombie_snorkle_outerleg_foot.png", "start": 18820773, "end": 18824045}, {"filename": "/reanim/Zombie_snorkle_outerleg_lower.png", "start": 18824045, "end": 18826260}, {"filename": "/reanim/Zombie_snorkle_outerleg_upper.png", "start": 18826260, "end": 18827462}, {"filename": "/reanim/Zombie_snorkle_snorkle.png", "start": 18827462, "end": 18831141}, {"filename": "/reanim/Zombie_snorkle_whitewater1.png", "start": 18831141, "end": 18832210}, {"filename": "/reanim/Zombie_snorkle_whitewater2.png", "start": 18832210, "end": 18833670}, {"filename": "/reanim/Zombie_snorkle_whitewater3.png", "start": 18833670, "end": 18835121}, {"filename": "/reanim/Zombie_tie.png", "start": 18835121, "end": 18836448}, {"filename": "/reanim/Zombie_tongue.png", "start": 18836448, "end": 18837174}, {"filename": "/reanim/Zombie_toupe.png", "start": 18837174, "end": 18838732}, {"filename": "/reanim/Zombie_underbody.png", "start": 18838732, "end": 18839221}, {"filename": "/reanim/Zombie_whitewater1.png", "start": 18839221, "end": 18840750}, {"filename": "/reanim/Zombie_whitewater2.png", "start": 18840750, "end": 18842264}, {"filename": "/reanim/Zombie_whitewater3.png", "start": 18842264, "end": 18843774}, {"filename": "/reanim/Zombie_yeti_body.png", "start": 18843774, "end": 18864529}, {"filename": "/reanim/Zombie_yeti_head.png", "start": 18864529, "end": 18879722}, {"filename": "/reanim/Zombie_yeti_innerarm_hand.png", "start": 18879722, "end": 18881968}, {"filename": "/reanim/Zombie_yeti_innerarm_lower.png", "start": 18881968, "end": 18885867}, {"filename": "/reanim/Zombie_yeti_innerarm_upper.png", "start": 18885867, "end": 18891983}, {"filename": "/reanim/Zombie_yeti_innerleg_foot.png", "start": 18891983, "end": 18894466}, {"filename": "/reanim/Zombie_yeti_innerleg_lower.png", "start": 18894466, "end": 18898619}, {"filename": "/reanim/Zombie_yeti_innerleg_upper.png", "start": 18898619, "end": 18901826}, {"filename": "/reanim/Zombie_yeti_jaw.png", "start": 18901826, "end": 18904365}, {"filename": "/reanim/Zombie_yeti_outerarm_hand.png", "start": 18904365, "end": 18907244}, {"filename": "/reanim/Zombie_yeti_outerarm_lower.png", "start": 18907244, "end": 18911379}, {"filename": "/reanim/Zombie_yeti_outerarm_upper.png", "start": 18911379, "end": 18917593}, {"filename": "/reanim/Zombie_yeti_outerarm_upper2.png", "start": 18917593, "end": 18924381}, {"filename": "/reanim/Zombie_yeti_outerleg_foot.png", "start": 18924381, "end": 18928043}, {"filename": "/reanim/Zombie_yeti_outerleg_lower.png", "start": 18928043, "end": 18934276}, {"filename": "/reanim/Zombie_yeti_outerleg_upper.png", "start": 18934276, "end": 18941173}, {"filename": "/reanim/Zombie_zamboni_1.png", "start": 18941173, "end": 18963931}, {"filename": "/reanim/Zombie_zamboni_1_damage1.png", "start": 18963931, "end": 18988455}, {"filename": "/reanim/Zombie_zamboni_1_damage2.png", "start": 18988455, "end": 19016077}, {"filename": "/reanim/Zombie_zamboni_2.png", "start": 19016077, "end": 19033262}, {"filename": "/reanim/Zombie_zamboni_2_damage1.png", "start": 19033262, "end": 19050776}, {"filename": "/reanim/Zombie_zamboni_2_damage2.png", "start": 19050776, "end": 19068410}, {"filename": "/reanim/Zombie_zamboni_3.png", "start": 19068410, "end": 19074837}, {"filename": "/reanim/Zombie_zamboni_4.png", "start": 19074837, "end": 19080557}, {"filename": "/reanim/Zombie_zamboni_brush.png", "start": 19080557, "end": 19082365}, {"filename": "/reanim/Zombie_zamboni_seat.png", "start": 19082365, "end": 19087104}, {"filename": "/reanim/Zombie_zamboni_wheel.png", "start": 19087104, "end": 19092024}, {"filename": "/reanim/Zombie_zamboni_wheel_flat.png", "start": 19092024, "end": 19097359}, {"filename": "/reanim/Zombie_zamboni_wires.png", "start": 19097359, "end": 19098046}, {"filename": "/reanim/Zombie_zambonidriver_beanie.png", "start": 19098046, "end": 19101519}, {"filename": "/reanim/Zombie_zambonidriver_body.png", "start": 19101519, "end": 19109440}, {"filename": "/reanim/Zombie_zambonidriver_innerarm.png", "start": 19109440, "end": 19110562}, {"filename": "/reanim/Zombie_zambonidriver_innerarm_hand.png", "start": 19110562, "end": 19112243}, {"filename": "/reanim/Zombie_zambonidriver_legs.png", "start": 19112243, "end": 19123367}, {"filename": "/reanim/Zombie_zambonidriver_lowerarm_outer.png", "start": 19123367, "end": 19124241}, {"filename": "/reanim/Zombie_zambonidriver_mullet1.png", "start": 19124241, "end": 19125606}, {"filename": "/reanim/Zombie_zambonidriver_mullet2.png", "start": 19125606, "end": 19128544}, {"filename": "/reanim/Zombie_zambonidriver_outerarm_hand.png", "start": 19128544, "end": 19130327}, {"filename": "/reanim/Zombie_zambonidriver_shoulder.png", "start": 19130327, "end": 19131716}, {"filename": "/reanim/Zombie_zambonidriver_upperarm.png", "start": 19131716, "end": 19132616}, {"filename": "/reanim/ZombiesWon.jpg", "start": 19132616, "end": 19176918}, {"filename": "/reanim/ZombiesWonScreen.png", "start": 19176918, "end": 19177023}, {"filename": "/reanim/ZombiesWon_.png", "start": 19177023, "end": 19210770}, {"filename": "/reanim/anim_sprout.png", "start": 19210770, "end": 19211551}, {"filename": "/reanim/coin_black.png", "start": 19211551, "end": 19213654}, {"filename": "/reanim/coin_black_gold.png", "start": 19213654, "end": 19216038}, {"filename": "/reanim/coin_gold2.png", "start": 19216038, "end": 19216409}, {"filename": "/reanim/coin_gold_dollar.png", "start": 19216409, "end": 19220655}, {"filename": "/reanim/coin_shading.png", "start": 19220655, "end": 19221059}, {"filename": "/reanim/coin_silver2.png", "start": 19221059, "end": 19221237}, {"filename": "/reanim/coin_silver_dollar.png", "start": 19221237, "end": 19223899}, {"filename": "/reanim/fire1.png", "start": 19223899, "end": 19232475}, {"filename": "/reanim/fire1_1.png", "start": 19232475, "end": 19242570}, {"filename": "/reanim/fire1_2.png", "start": 19242570, "end": 19253890}, {"filename": "/reanim/fire1_3.png", "start": 19253890, "end": 19265110}, {"filename": "/reanim/fire2.png", "start": 19265110, "end": 19272569}, {"filename": "/reanim/fire3.png", "start": 19272569, "end": 19281071}, {"filename": "/reanim/fire4.png", "start": 19281071, "end": 19290235}, {"filename": "/reanim/fire4b.png", "start": 19290235, "end": 19297630}, {"filename": "/reanim/fire5.png", "start": 19297630, "end": 19304435}, {"filename": "/reanim/fire5b.png", "start": 19304435, "end": 19309585}, {"filename": "/reanim/fire6.png", "start": 19309585, "end": 19315986}, {"filename": "/reanim/fire6b.png", "start": 19315986, "end": 19320084}, {"filename": "/reanim/fire7.png", "start": 19320084, "end": 19323188}, {"filename": "/reanim/fire7b.png", "start": 19323188, "end": 19325026}, {"filename": "/reanim/fire8.png", "start": 19325026, "end": 19325565}, {"filename": "/reanim/fullscreen.png", "start": 19325565, "end": 19325657}, {"filename": "/reanim/hammer_1.png", "start": 19325657, "end": 19330665}, {"filename": "/reanim/leaf1.png", "start": 19330665, "end": 19332896}, {"filename": "/reanim/leaf2.png", "start": 19332896, "end": 19335578}, {"filename": "/reanim/leaf3.png", "start": 19335578, "end": 19338372}, {"filename": "/reanim/leaf4.png", "start": 19338372, "end": 19339075}, {"filename": "/reanim/leafbunch1.png", "start": 19339075, "end": 19367033}, {"filename": "/reanim/leafbunch2.png", "start": 19367033, "end": 19388787}, {"filename": "/reanim/leafbunch3.png", "start": 19388787, "end": 19409322}, {"filename": "/reanim/puff_1.png", "start": 19409322, "end": 19410527}, {"filename": "/reanim/puff_2.png", "start": 19410527, "end": 19411970}, {"filename": "/reanim/puff_3.png", "start": 19411970, "end": 19413919}, {"filename": "/reanim/puff_4.png", "start": 19413919, "end": 19416830}, {"filename": "/reanim/puff_5.png", "start": 19416830, "end": 19420760}, {"filename": "/reanim/puff_6.png", "start": 19420760, "end": 19424279}, {"filename": "/reanim/puff_7.png", "start": 19424279, "end": 19426545}, {"filename": "/reanim/pumpkin_damage1.png", "start": 19426545, "end": 19441519}, {"filename": "/reanim/rake1.png", "start": 19441519, "end": 19443056}, {"filename": "/reanim/rake2.png", "start": 19443056, "end": 19444445}, {"filename": "/reanim/rake_handle.png", "start": 19444445, "end": 19445096}, {"filename": "/reanim/rot.png", "start": 19445096, "end": 19446640}, {"filename": "/reanim/splash1.png", "start": 19446640, "end": 19455852}, {"filename": "/reanim/splash2.png", "start": 19455852, "end": 19470412}, {"filename": "/reanim/splash3.png", "start": 19470412, "end": 19503825}, {"filename": "/reanim/splash4.png", "start": 19503825, "end": 19517429}, {"filename": "/reanim/splash5.png", "start": 19517429, "end": 19519591}, {"filename": "/reanim/splash6.png", "start": 19519591, "end": 19521325}, {"filename": "/reanim/splash_1.png", "start": 19521325, "end": 19524217}, {"filename": "/reanim/splash_2.png", "start": 19524217, "end": 19526509}, {"filename": "/reanim/splash_3.png", "start": 19526509, "end": 19530237}, {"filename": "/reanim/splash_4.png", "start": 19530237, "end": 19531899}, {"filename": "/reanim/splash_particle.png", "start": 19531899, "end": 19532251}, {"filename": "/reanim/splash_ring.png", "start": 19532251, "end": 19534160}, {"filename": "/reanim/sprout_body.png", "start": 19534160, "end": 19535297}, {"filename": "/reanim/sprout_body1.png", "start": 19535297, "end": 19536217}, {"filename": "/reanim/sprout_body2.png", "start": 19536217, "end": 19536760}, {"filename": "/reanim/sprout_petal.png", "start": 19536760, "end": 19537576}, {"filename": "/reanim/tree01.png", "start": 19537576, "end": 19539484}, {"filename": "/reanim/tree1.png", "start": 19539484, "end": 19542950}, {"filename": "/reanim/tree2.png", "start": 19542950, "end": 19550612}, {"filename": "/reanim/tree3.png", "start": 19550612, "end": 19571234}, {"filename": "/reanim/tree4.png", "start": 19571234, "end": 19601113}, {"filename": "/reanim/tree5.png", "start": 19601113, "end": 19654913}, {"filename": "/reanim/tree6.jpg", "start": 19654913, "end": 19686512}, {"filename": "/reanim/tree6_.png", "start": 19686512, "end": 19707205}, {"filename": "/reanim/tree7.jpg", "start": 19707205, "end": 19756894}, {"filename": "/reanim/tree7_.png", "start": 19756894, "end": 19786831}, {"filename": "/reanim/tree8.jpg", "start": 19786831, "end": 19842459}, {"filename": "/reanim/tree8_.png", "start": 19842459, "end": 19867524}, {"filename": "/reanim/tree9.jpg", "start": 19867524, "end": 19910546}, {"filename": "/reanim/tree9_.png", "start": 19910546, "end": 19928225}, {"filename": "/reanim/tree_bg.jpg", "start": 19928225, "end": 19937571}, {"filename": "/reanim/tree_grass.jpg", "start": 19937571, "end": 19949564}, {"filename": "/reanim/tree_grass_.png", "start": 19949564, "end": 19954417}, {"filename": "/reanim/tree_overlay4.png", "start": 19954417, "end": 19961477}, {"filename": "/reanim/tree_overlay5.png", "start": 19961477, "end": 19973288}, {"filename": "/reanim/tree_overlay6.png", "start": 19973288, "end": 19999653}, {"filename": "/reanim/tree_overlay7.png", "start": 19999653, "end": 20054286}, {"filename": "/reanim/tree_overlay8.jpg", "start": 20054286, "end": 20070993}, {"filename": "/reanim/tree_overlay8_.png", "start": 20070993, "end": 20079702}, {"filename": "/reanim/tree_overlay9.jpg", "start": 20079702, "end": 20098581}, {"filename": "/reanim/tree_overlay9_.png", "start": 20098581, "end": 20111276}, {"filename": "/reanim/zombie_football_leftarm_upper.png", "start": 20111276, "end": 20112005}, {"filename": "/reanim/zombie_football_leftarm_upper2.png", "start": 20112005, "end": 20112918}, {"filename": "/reanim/zombie_football_rightarm_hand.png", "start": 20112918, "end": 20114981}, {"filename": "/reanim/zombie_football_rightarm_lower.png", "start": 20114981, "end": 20116525}, {"filename": "/reanim/zombie_football_rightarm_upper.png", "start": 20116525, "end": 20117267}, {"filename": "/sounds/RVthrow.ogg", "start": 20117267, "end": 20134744}, {"filename": "/sounds/ZombiesOnYourLawn.ogg", "start": 20134744, "end": 21746869}, {"filename": "/sounds/achievement.ogg", "start": 21746869, "end": 21762250}, {"filename": "/sounds/awooga.ogg", "start": 21762250, "end": 21829423}, {"filename": "/sounds/balloon_pop.ogg", "start": 21829423, "end": 21845689}, {"filename": "/sounds/ballooninflate.ogg", "start": 21845689, "end": 21865730}, {"filename": "/sounds/basketball.ogg", "start": 21865730, "end": 21877163}, {"filename": "/sounds/bigchomp.ogg", "start": 21877163, "end": 21888843}, {"filename": "/sounds/bleep.ogg", "start": 21888843, "end": 21894487}, {"filename": "/sounds/blover.ogg", "start": 21894487, "end": 21939458}, {"filename": "/sounds/boing.ogg", "start": 21939458, "end": 21958411}, {"filename": "/sounds/bonk.ogg", "start": 21958411, "end": 21967956}, {"filename": "/sounds/bossboulderattack.ogg", "start": 21967956, "end": 21994529}, {"filename": "/sounds/bossexplosion.ogg", "start": 21994529, "end": 22046312}, {"filename": "/sounds/bowling.ogg", "start": 22046312, "end": 22077464}, {"filename": "/sounds/bowlingimpact.ogg", "start": 22077464, "end": 22122543}, {"filename": "/sounds/bowlingimpact2.ogg", "start": 22122543, "end": 22159555}, {"filename": "/sounds/bugspray.ogg", "start": 22159555, "end": 22173684}, {"filename": "/sounds/bungee_scream.ogg", "start": 22173684, "end": 22205944}, {"filename": "/sounds/bungee_scream2.ogg", "start": 22205944, "end": 22237701}, {"filename": "/sounds/bungee_scream3.ogg", "start": 22237701, "end": 22265604}, {"filename": "/sounds/butter.ogg", "start": 22265604, "end": 22282173}, {"filename": "/sounds/buttonclick.ogg", "start": 22282173, "end": 22298533}, {"filename": "/sounds/buzzer.ogg", "start": 22298533, "end": 22308865}, {"filename": "/sounds/ceramic.ogg", "start": 22308865, "end": 22317986}, {"filename": "/sounds/cherrybomb.ogg", "start": 22317986, "end": 22373094}, {"filename": "/sounds/chime.ogg", "start": 22373094, "end": 22395907}, {"filename": "/sounds/chomp.ogg", "start": 22395907, "end": 22425324}, {"filename": "/sounds/chomp2.ogg", "start": 22425324, "end": 22458919}, {"filename": "/sounds/chompsoft.ogg", "start": 22458919, "end": 22488015}, {"filename": "/sounds/coblaunch.ogg", "start": 22488015, "end": 22514341}, {"filename": "/sounds/coffee.ogg", "start": 22514341, "end": 22524673}, {"filename": "/sounds/coin.ogg", "start": 22524673, "end": 22537312}, {"filename": "/sounds/crazydavecrazy.ogg", "start": 22537312, "end": 22565634}, {"filename": "/sounds/crazydaveextralong1.ogg", "start": 22565634, "end": 22605772}, {"filename": "/sounds/crazydaveextralong2.ogg", "start": 22605772, "end": 22641419}, {"filename": "/sounds/crazydaveextralong3.ogg", "start": 22641419, "end": 22668598}, {"filename": "/sounds/crazydavelong1.ogg", "start": 22668598, "end": 22693171}, {"filename": "/sounds/crazydavelong2.ogg", "start": 22693171, "end": 22718514}, {"filename": "/sounds/crazydavelong3.ogg", "start": 22718514, "end": 22743118}, {"filename": "/sounds/crazydavescream.ogg", "start": 22743118, "end": 22763254}, {"filename": "/sounds/crazydavescream2.ogg", "start": 22763254, "end": 22786063}, {"filename": "/sounds/crazydaveshort1.ogg", "start": 22786063, "end": 22800648}, {"filename": "/sounds/crazydaveshort2.ogg", "start": 22800648, "end": 22813772}, {"filename": "/sounds/crazydaveshort3.ogg", "start": 22813772, "end": 22829421}, {"filename": "/sounds/dancer.ogg", "start": 22829421, "end": 22916081}, {"filename": "/sounds/diamond.au", "start": 22916081, "end": 22920306}, {"filename": "/sounds/digger_zombie.ogg", "start": 22920306, "end": 22946799}, {"filename": "/sounds/dirt_rise.ogg", "start": 22946799, "end": 22962615}, {"filename": "/sounds/dolphin_appears.ogg", "start": 22962615, "end": 22985439}, {"filename": "/sounds/dolphin_before_jumping.ogg", "start": 22985439, "end": 22998269}, {"filename": "/sounds/doomshroom.ogg", "start": 22998269, "end": 23080881}, {"filename": "/sounds/evillaugh.ogg", "start": 23080881, "end": 23096335}, {"filename": "/sounds/explosion.ogg", "start": 23096335, "end": 23133263}, {"filename": "/sounds/fertilizer.ogg", "start": 23133263, "end": 23148980}, {"filename": "/sounds/finalfanfare.ogg", "start": 23148980, "end": 23214456}, {"filename": "/sounds/finalwave.ogg", "start": 23214456, "end": 23273273}, {"filename": "/sounds/firepea.ogg", "start": 23273273, "end": 23283096}, {"filename": "/sounds/floop.ogg", "start": 23283096, "end": 23286483}, {"filename": "/sounds/frozen.ogg", "start": 23286483, "end": 23361214}, {"filename": "/sounds/fume.ogg", "start": 23361214, "end": 23390113}, {"filename": "/sounds/gargantuar_thump.ogg", "start": 23390113, "end": 23416841}, {"filename": "/sounds/gargantudeath.ogg", "start": 23416841, "end": 23448156}, {"filename": "/sounds/grassstep.ogg", "start": 23448156, "end": 23455819}, {"filename": "/sounds/gravebusterchomp.ogg", "start": 23455819, "end": 23515393}, {"filename": "/sounds/gravebutton.ogg", "start": 23515393, "end": 23529931}, {"filename": "/sounds/gravestone_rumble.ogg", "start": 23529931, "end": 23550652}, {"filename": "/sounds/groan.ogg", "start": 23550652, "end": 23566772}, {"filename": "/sounds/groan2.ogg", "start": 23566772, "end": 23581481}, {"filename": "/sounds/groan3.ogg", "start": 23581481, "end": 23605111}, {"filename": "/sounds/groan4.ogg", "start": 23605111, "end": 23624048}, {"filename": "/sounds/groan5.ogg", "start": 23624048, "end": 23644731}, {"filename": "/sounds/groan6.ogg", "start": 23644731, "end": 23661357}, {"filename": "/sounds/gulp.ogg", "start": 23661357, "end": 23671668}, {"filename": "/sounds/hatchback_close.ogg", "start": 23671668, "end": 23694143}, {"filename": "/sounds/hatchback_open.ogg", "start": 23694143, "end": 23734314}, {"filename": "/sounds/hugewave.ogg", "start": 23734314, "end": 23845821}, {"filename": "/sounds/hydraulic.ogg", "start": 23845821, "end": 23867518}, {"filename": "/sounds/hydraulic_short.ogg", "start": 23867518, "end": 23892121}, {"filename": "/sounds/ignite.ogg", "start": 23892121, "end": 23906750}, {"filename": "/sounds/ignite2.ogg", "start": 23906750, "end": 23918576}, {"filename": "/sounds/imp.ogg", "start": 23918576, "end": 23940972}, {"filename": "/sounds/imp2.ogg", "start": 23940972, "end": 23957899}, {"filename": "/sounds/jack_surprise.ogg", "start": 23957899, "end": 23968027}, {"filename": "/sounds/jack_surprise2.ogg", "start": 23968027, "end": 23980165}, {"filename": "/sounds/jackinthebox.ogg", "start": 23980165, "end": 24048955}, {"filename": "/sounds/jalapeno.ogg", "start": 24048955, "end": 24083469}, {"filename": "/sounds/juicy.ogg", "start": 24083469, "end": 24098299}, {"filename": "/sounds/kernelpult.ogg", "start": 24098299, "end": 24104346}, {"filename": "/sounds/kernelpult2.ogg", "start": 24104346, "end": 24112641}, {"filename": "/sounds/ladder_zombie.ogg", "start": 24112641, "end": 24122277}, {"filename": "/sounds/lawnmower.ogg", "start": 24122277, "end": 24179202}, {"filename": "/sounds/lightfill.ogg", "start": 24179202, "end": 24238333}, {"filename": "/sounds/limbs_pop.ogg", "start": 24238333, "end": 24249295}, {"filename": "/sounds/loadingbar_flower.ogg", "start": 24249295, "end": 24264093}, {"filename": "/sounds/loadingbar_zombie.ogg", "start": 24264093, "end": 24278802}, {"filename": "/sounds/losemusic.ogg", "start": 24278802, "end": 24373751}, {"filename": "/sounds/lowgroan.ogg", "start": 24373751, "end": 24398732}, {"filename": "/sounds/lowgroan2.ogg", "start": 24398732, "end": 24416815}, {"filename": "/sounds/magnetshroom.ogg", "start": 24416815, "end": 24447941}, {"filename": "/sounds/mainmusic.mo3", "start": 24447941, "end": 26681546}, {"filename": "/sounds/mainmusic_hihats.mo3", "start": 26681546, "end": 26728568}, {"filename": "/sounds/melonimpact.ogg", "start": 26728568, "end": 26739658}, {"filename": "/sounds/melonimpact2.ogg", "start": 26739658, "end": 26752330}, {"filename": "/sounds/mindcontrolled.ogg", "start": 26752330, "end": 26779788}, {"filename": "/sounds/moneyfalls.ogg", "start": 26779788, "end": 26787631}, {"filename": "/sounds/newspaper_rarrgh.ogg", "start": 26787631, "end": 26808325}, {"filename": "/sounds/newspaper_rarrgh2.ogg", "start": 26808325, "end": 26826842}, {"filename": "/sounds/newspaper_rip.ogg", "start": 26826842, "end": 26842504}, {"filename": "/sounds/paper.ogg", "start": 26842504, "end": 26855464}, {"filename": "/sounds/pause.ogg", "start": 26855464, "end": 26866643}, {"filename": "/sounds/phonograph.ogg", "start": 26866643, "end": 26897109}, {"filename": "/sounds/plant.ogg", "start": 26897109, "end": 26909784}, {"filename": "/sounds/plant2.ogg", "start": 26909784, "end": 26929592}, {"filename": "/sounds/plant_water.ogg", "start": 26929592, "end": 26954134}, {"filename": "/sounds/plantern.ogg", "start": 26954134, "end": 26975342}, {"filename": "/sounds/plantgrow.ogg", "start": 26975342, "end": 26994035}, {"filename": "/sounds/plastichit.ogg", "start": 26994035, "end": 27001072}, {"filename": "/sounds/plastichit2.ogg", "start": 27001072, "end": 27007755}, {"filename": "/sounds/pogo_zombie.ogg", "start": 27007755, "end": 27018518}, {"filename": "/sounds/points.ogg", "start": 27018518, "end": 27041816}, {"filename": "/sounds/polevault.ogg", "start": 27041816, "end": 27074796}, {"filename": "/sounds/pool_cleaner.ogg", "start": 27074796, "end": 27112040}, {"filename": "/sounds/portal.ogg", "start": 27112040, "end": 27130408}, {"filename": "/sounds/potato_mine.ogg", "start": 27130408, "end": 27165871}, {"filename": "/sounds/prize.ogg", "start": 27165871, "end": 27185895}, {"filename": "/sounds/puff.ogg", "start": 27185895, "end": 27193712}, {"filename": "/sounds/rain.ogg", "start": 27193712, "end": 27227991}, {"filename": "/sounds/readysetplant.ogg", "start": 27227991, "end": 27318697}, {"filename": "/sounds/reverse_explosion.ogg", "start": 27318697, "end": 27333804}, {"filename": "/sounds/roll_in.ogg", "start": 27333804, "end": 27360629}, {"filename": "/sounds/scream.ogg", "start": 27360629, "end": 27394154}, {"filename": "/sounds/seedlift.ogg", "start": 27394154, "end": 27407795}, {"filename": "/sounds/shieldhit.ogg", "start": 27407795, "end": 27415894}, {"filename": "/sounds/shieldhit2.ogg", "start": 27415894, "end": 27425615}, {"filename": "/sounds/shoop.ogg", "start": 27425615, "end": 27437642}, {"filename": "/sounds/shovel.ogg", "start": 27437642, "end": 27444678}, {"filename": "/sounds/siren.ogg", "start": 27444678, "end": 27509682}, {"filename": "/sounds/slotmachine.ogg", "start": 27509682, "end": 27527645}, {"filename": "/sounds/slurp.ogg", "start": 27527645, "end": 27532994}, {"filename": "/sounds/snow_pea_sparkles.ogg", "start": 27532994, "end": 27548727}, {"filename": "/sounds/splat.ogg", "start": 27548727, "end": 27560868}, {"filename": "/sounds/splat2.ogg", "start": 27560868, "end": 27571133}, {"filename": "/sounds/splat3.ogg", "start": 27571133, "end": 27583168}, {"filename": "/sounds/squash_hmm.ogg", "start": 27583168, "end": 27595938}, {"filename": "/sounds/squash_hmm2.ogg", "start": 27595938, "end": 27608041}, {"filename": "/sounds/sukhbir.ogg", "start": 27608041, "end": 27632534}, {"filename": "/sounds/sukhbir2.ogg", "start": 27632534, "end": 27654652}, {"filename": "/sounds/sukhbir3.ogg", "start": 27654652, "end": 27682715}, {"filename": "/sounds/sukhbir4.ogg", "start": 27682715, "end": 27695331}, {"filename": "/sounds/sukhbir5.ogg", "start": 27695331, "end": 27707340}, {"filename": "/sounds/sukhbir6.ogg", "start": 27707340, "end": 27726953}, {"filename": "/sounds/swing.ogg", "start": 27726953, "end": 27734082}, {"filename": "/sounds/tap.ogg", "start": 27734082, "end": 27747031}, {"filename": "/sounds/tap2.ogg", "start": 27747031, "end": 27759523}, {"filename": "/sounds/tapglass.au", "start": 27759523, "end": 27762333}, {"filename": "/sounds/throw.ogg", "start": 27762333, "end": 27769314}, {"filename": "/sounds/throw2.ogg", "start": 27769314, "end": 27778596}, {"filename": "/sounds/thunder.ogg", "start": 27778596, "end": 27821997}, {"filename": "/sounds/vase_breaking.ogg", "start": 27821997, "end": 27833773}, {"filename": "/sounds/wakeup.ogg", "start": 27833773, "end": 27845129}, {"filename": "/sounds/watering.ogg", "start": 27845129, "end": 27861069}, {"filename": "/sounds/winmusic.ogg", "start": 27861069, "end": 27930472}, {"filename": "/sounds/yuck.ogg", "start": 27930472, "end": 27942600}, {"filename": "/sounds/yuck2.ogg", "start": 27942600, "end": 27953501}, {"filename": "/sounds/zamboni.ogg", "start": 27953501, "end": 27990263}, {"filename": "/sounds/zombaquarium_die.ogg", "start": 27990263, "end": 27998387}, {"filename": "/sounds/zombie_entering_water.ogg", "start": 27998387, "end": 28028199}, {"filename": "/sounds/zombie_falling_1.ogg", "start": 28028199, "end": 28043717}, {"filename": "/sounds/zombie_falling_2.ogg", "start": 28043717, "end": 28062504}, {"filename": "/sounds/zombiesplash.ogg", "start": 28062504, "end": 28109703}], "remote_package_size": 28109703});

  })();

// end include: C:\Users\gcool\AppData\Local\Temp\tmpemkspix5.js


var programArgs = [];
var thisProgram = './this.program';
var quit_ = (status, toThrow) => {
  throw toThrow;
};

// In MODULARIZE mode _scriptName needs to be captured already at the very top of the page immediately when the page is parsed, so it is generated there
// before the page load. In non-MODULARIZE modes generate it here.
var _scriptName = globalThis.document?.currentScript?.src;

if (typeof __filename !== 'undefined') { // Node
  _scriptName = __filename;
} else
if (ENVIRONMENT_IS_WORKER) {
  _scriptName = self.location.href;
}

// `/` should be present at the end if `scriptDirectory` is not empty
var scriptDirectory = '';
function locateFile(path) {
  if (Module['locateFile']) {
    return Module['locateFile'](path, scriptDirectory);
  }
  return scriptDirectory + path;
}

// Hooks that are implemented differently in different runtime environments.
var readAsync, readBinary;

if (ENVIRONMENT_IS_NODE) {

  // These modules will usually be used on Node.js. Load them eagerly to avoid
  // the complexity of lazy-loading.
  var fs = require('node:fs');

  scriptDirectory = __dirname + '/';

// include: node_shell_read.js
readBinary = (filename) => {
  // We need to re-wrap `file://` strings to URLs.
  filename = isFileURI(filename) ? new URL(filename) : filename;
  var ret = fs.readFileSync(filename);
  return ret;
};

readAsync = async (filename, binary = true) => {
  // See the comment in the `readBinary` function.
  filename = isFileURI(filename) ? new URL(filename) : filename;
  var ret = fs.readFileSync(filename, binary ? undefined : 'utf8');
  return ret;
};
// end include: node_shell_read.js
  if (process.argv.length > 1) {
    thisProgram = process.argv[1].replace(/\\/g, '/');
  }

  programArgs = process.argv.slice(2);

  // MODULARIZE will export the module in the proper place outside, we don't need to export here
  if (typeof module !== 'undefined') {
    module['exports'] = Module;
  }

  quit_ = (status, toThrow) => {
    process.exitCode = status;
    throw toThrow;
  };

} else

// Note that this includes Node.js workers when relevant (pthreads is enabled).
// Node.js workers are detected as a combination of ENVIRONMENT_IS_WORKER and
// ENVIRONMENT_IS_NODE.
if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
  try {
    scriptDirectory = new URL('.', _scriptName).href; // includes trailing slash
  } catch {
    // Must be a `blob:` or `data:` URL (e.g. `blob:http://site.com/etc/etc`), we cannot
    // infer anything from them.
  }

  {
// include: web_or_worker_shell_read.js
if (ENVIRONMENT_IS_WORKER) {
    readBinary = (url) => {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', url, false);
      xhr.responseType = 'arraybuffer';
      xhr.send(null);
      return new Uint8Array(/** @type{!ArrayBuffer} */(xhr.response));
    };
  }

  readAsync = async (url) => {
    // Fetch has some additional restrictions over XHR, like it can't be used on a file:// url.
    // See https://github.com/github/fetch/pull/92#issuecomment-140665932
    // Cordova or Electron apps are typically loaded from a file:// url.
    // So use XHR on webview if URL is a file URL.
    if (isFileURI(url)) {
      return new Promise((resolve, reject) => {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.responseType = 'arraybuffer';
        xhr.onload = () => {
          if (xhr.status == 200 || (xhr.status == 0 && xhr.response)) { // file URLs can return 0
            resolve(xhr.response);
            return;
          }
          reject(xhr.status);
        };
        xhr.onerror = reject;
        xhr.send(null);
      });
    }
    var response = await fetch(url, { credentials: 'same-origin' });
    if (response.ok) {
      return response.arrayBuffer();
    }
    throw new Error(response.status + ' : ' + response.url);
  };
// end include: web_or_worker_shell_read.js
  }
} else
{
}

var out = console.log.bind(console);
var err = console.error.bind(console);

// end include: shell.js

// include: preamble.js
// === Preamble library stuff ===

// Documentation for the public APIs defined in this file must be updated in:
//    site/source/docs/api_reference/preamble.js.rst
// A prebuilt local version of the documentation is available at:
//    site/build/text/docs/api_reference/preamble.js.txt
// You can also build docs locally as HTML or other formats in site/
// An online HTML version (which may be of a different version of Emscripten)
//    is up at https://emscripten.org/docs/api_reference/preamble.js.html

var wasmBinary;

// Wasm globals

var wasmModule;

//========================================
// Runtime essentials
//========================================

// whether we are quitting the application. no code should run after this.
// set in exit() and abort()
var ABORT = false;

// set by exit() and abort().  Passed to 'onExit' handler.
// NOTE: This is also used as the process return code in shell environments
// but only when noExitRuntime is false.
var EXITSTATUS;

// In STRICT mode, we only define assert() when ASSERTIONS is set.  i.e. we
// don't define it at all in release modes.  This matches the behaviour of
// MINIMAL_RUNTIME.
// TODO(sbc): Make this the default even without STRICT enabled.
/** @type {function(*, string=)} */
function assert(condition, text) {
  if (!condition) {
    // This build was created without ASSERTIONS defined.  `assert()` should not
    // ever be called in this configuration but in case there are callers in
    // the wild leave this simple abort() implementation here for now.
    abort(text);
  }
}

/**
 * Indicates whether filename is delivered via file protocol (as opposed to http/https)
 * @noinline
 */
var isFileURI = (filename) => filename.startsWith('file://');

// include: runtime_common.js
// include: runtime_exceptions.js
// Base Emscripten EH error class
class EmscriptenEH {}

class EmscriptenSjLj extends EmscriptenEH {}

class CppException extends EmscriptenEH {
  constructor(excPtr) {
    super();
    this.excPtr = excPtr;
  }
}

// end include: runtime_exceptions.js
// include: runtime_debug.js
// end include: runtime_debug.js
// Memory management

var runtimeInitialized = false;



// When ALLOW_MEMORY_GROWTH is enabled, the conversion from Wasm
// memory to ArrayBuffer requires some additional logic.
function getMemoryBuffer() {
  return wasmMemory.buffer;
}

function updateMemoryViews() {
  // If we already have a heap that is resizeable/growable buffer we don't
  // need to do anything in updateMemoryViews.
  if (HEAP8?.buffer?.resizable) return;
  var b = getMemoryBuffer();
  HEAP8 = new Int8Array(b);
  HEAP16 = new Int16Array(b);
  Module['HEAPU8'] = HEAPU8 = new Uint8Array(b);
  HEAPU16 = new Uint16Array(b);
  HEAP32 = new Int32Array(b);
  HEAPU32 = new Uint32Array(b);
  HEAPF32 = new Float32Array(b);
  HEAPF64 = new Float64Array(b);
  HEAP64 = new BigInt64Array(b);
  HEAPU64 = new BigUint64Array(b);
}

// include: memoryprofiler.js
// end include: memoryprofiler.js
// end include: runtime_common.js
function preRun() {
  var preRun = Module['preRun'];
  if (preRun) {
    if (typeof preRun === 'function') preRun = [preRun];
    onPreRuns.push(...preRun);
  }
  // Begin ATPRERUNS hooks
  callRuntimeCallbacks(onPreRuns);
  // End ATPRERUNS hooks
}

function initRuntime() {
  runtimeInitialized = true;

  // Begin ATINITS hooks
  if (!Module['noFSInit'] && !FS.initialized) FS.init();
TTY.init();
  // End ATINITS hooks

  wasmExports['__wasm_call_ctors']();

  // Begin ATPOSTCTORS hooks
  FS.ignorePermissions = false;
  // End ATPOSTCTORS hooks

}

function postRun() {

  var postRun = Module['postRun'];
  if (postRun) {
    if (typeof postRun === 'function') postRun = [postRun];
    onPostRuns.push(...postRun);
  }

  // Begin ATPOSTRUNS hooks
  callRuntimeCallbacks(onPostRuns);
  // End ATPOSTRUNS hooks
}

/**
 * @param {string|number=} what
 */
function abort(what) {
  Module['onAbort']?.(what);

  what = `Aborted(${what})`;
  // TODO(sbc): Should we remove printing and leave it up to whoever
  // catches the exception?
  err(what);

  ABORT = true;

  what += '. Build with -sASSERTIONS for more info.';

  // Use a wasm runtime error, because a JS error might be seen as a foreign
  // exception, which means we'd run destructors on it. We need the error to
  // simply make the program stop.
  // FIXME This approach does not work in Wasm EH because it currently does not assume
  // all RuntimeErrors are from traps; it decides whether a RuntimeError is from
  // a trap or not based on a hidden field within the object. So at the moment
  // we don't have a way of throwing a wasm trap from JS. TODO Make a JS API that
  // allows this in the wasm spec.
  throw new WebAssembly.RuntimeError(what);
}

var wasmBinaryFile;

function findWasmBinary() {
  return locateFile('pvz.wasm');
}

function getBinarySync(file) {
  if (readBinary) {
    return readBinary(file);
  }
  // Throwing a plain string here, even though it not normally advisable since
  // this gets turning into an `abort` in instantiateArrayBuffer.
  throw 'both async and sync fetching of the wasm failed';
}

async function getWasmBinary(binaryFile) {
  // If we don't have the binary yet, load it asynchronously using readAsync.
  if (!wasmBinary) {
    // Fetch the binary using readAsync
    try {
      // Await so a rejection is caught and falls back to getBinarySync.
      return await readAsync(binaryFile);
    } catch {
      // Fall back to getBinarySync below;
    }
  }

  // Otherwise, getBinarySync should be able to get it synchronously
  return getBinarySync(binaryFile);
}

async function instantiateArrayBuffer(binaryFile, imports) {
  try {
    var binary = await getWasmBinary(binaryFile);
    var instance = await WebAssembly.instantiate(binary, imports);
    return instance;
  } catch (reason) {
    err(`failed to asynchronously prepare wasm: ${reason}`);

    abort(reason);
  }
}

async function instantiateAsync(binary, binaryFile, imports) {
  if (!binary
      // Don't use streaming for file:// delivered objects in a webview, fetch them synchronously.
      && !isFileURI(binaryFile)
      // Avoid using instantiateStreaming() on Node.js since the `fetch()` API
      // does not support `file://` URLs.
      // See: https://github.com/emscripten-core/emscripten/pull/16917
      && !ENVIRONMENT_IS_NODE
     ) {
    try {
      var response = fetch(binaryFile, { credentials: 'same-origin' });
      var instantiationResult = await WebAssembly.instantiateStreaming(response, imports);
      return instantiationResult;
    } catch (reason) {
      // We expect the most common failure cause to be a bad MIME type for the binary,
      // in which case falling back to ArrayBuffer instantiation should work.
      err(`wasm streaming compile failed: ${reason}`);
      err('falling back to ArrayBuffer instantiation');
      // fall back of instantiateArrayBuffer below
    };
  }
  return instantiateArrayBuffer(binaryFile, imports);
}

function getWasmImports() {
  // prepare imports
  var imports = {
    'env': wasmImports,
    'wasi_snapshot_preview1': wasmImports,
  };
  return imports;
}

// Create the wasm instance.
// Receives the wasm imports, returns the exports.
async function createWasm() {
  // Load the wasm module and create an instance of using native support in the JS engine.
  // handle a generated wasm instance, receiving its exports and
  // performing other necessary setup
  function receiveInstance(instance) {
    wasmExports = instance.exports;

    assignWasmExports(wasmExports);

    updateMemoryViews();

    return wasmExports;
  }

  var info = getWasmImports();

  // User shell pages can write their own Module.instantiateWasm = function(imports, successCallback) callback
  // to manually instantiate the Wasm module themselves. This allows pages to
  // run the instantiation parallel to any other async startup actions they are
  // performing.
  // Also pthreads and wasm workers initialize the wasm instance through this
  // path.
  var instantiateWasm = Module['instantiateWasm'];
  if (instantiateWasm) {
    return new Promise((resolve) => {
        instantiateWasm(info, (inst, mod) => {
          wasmModule = mod;
          resolve(receiveInstance(inst));
        });
    });
  }

  wasmBinaryFile ??= findWasmBinary();
  var result = await instantiateAsync(wasmBinary, wasmBinaryFile, info);
  wasmModule = result.module;
  return receiveInstance(result.instance);
}

// end include: preamble.js

// Begin JS library code

  class ExitStatus {
      name = 'ExitStatus';
      constructor(status) {
        this.message = `Program terminated with exit(${status})`;
        this.status = status;
      }
    }
  /** @type {!Int8Array} */
  var HEAP8;
  var callRuntimeCallbacks = (callbacks) => {
      while (callbacks.length > 0) {
        // Pass the module as the first argument.
        callbacks.shift()(Module);
      }
    };
  var onPostRuns = [];
  var addOnPostRun = (cb) => onPostRuns.push(cb);
  var onPreRuns = [];
  var addOnPreRun = (cb) => onPreRuns.push(cb);

  var noExitRuntime = true;
  var stackRestore = (val) => __emscripten_stack_restore(val);
  var stackSave = () => _emscripten_stack_get_current();

  /** @type {!Uint8Array} */
  var HEAPU8;
  var UTF8Decoder = globalThis.TextDecoder && new TextDecoder();
  
    /**
   * heapOrArray is either a regular array, or a JavaScript typed array view.
   * @param {number} idx
   * @param {number=} maxBytesToRead
   * @param {boolean=} ignoreNul
   * @return {number}
   */
  var findStringEnd = (heapOrArray, idx, maxBytesToRead, ignoreNul) => {
      var maxIdx = idx + maxBytesToRead;
      if (ignoreNul) return maxIdx;
      // TextDecoder needs to know the byte length in advance, it doesn't stop on
      // null terminator by itself.
      // As a tiny code save trick, compare idx against maxIdx using a negation,
      // so that maxBytesToRead=undefined/NaN means Infinity.
      while (heapOrArray[idx] && !(idx >= maxIdx)) ++idx;
      return idx;
    };
  
    /**
   * Given a pointer 'idx' to a null-terminated UTF8-encoded string in the given
   * array that contains uint8 values, returns a copy of that string as a
   * Javascript String object.
   * heapOrArray is either a regular array, or a JavaScript typed array view.
   * @param {number=} idx
   * @param {number=} maxBytesToRead
   * @param {boolean=} ignoreNul - If true, the function will not stop on a NUL character.
   * @return {string}
   */
  var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead, ignoreNul) => {
  
      var endPtr = findStringEnd(heapOrArray, idx, maxBytesToRead, ignoreNul);
  
      // When using conditional TextDecoder, skip it for short strings as the overhead of the native call is not worth it.
      if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
        return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
      }
      var str = '';
      while (idx < endPtr) {
        // For UTF8 byte structure, see:
        // http://en.wikipedia.org/wiki/UTF-8#Description
        // https://www.ietf.org/rfc/rfc2279.txt
        // https://tools.ietf.org/html/rfc3629
        var u0 = heapOrArray[idx++];
        if (!(u0 & 0x80)) { str += String.fromCharCode(u0); continue; }
        var u1 = heapOrArray[idx++] & 63;
        if ((u0 & 0xE0) == 0xC0) { str += String.fromCharCode(((u0 & 31) << 6) | u1); continue; }
        var u2 = heapOrArray[idx++] & 63;
        if ((u0 & 0xF0) == 0xE0) {
          u0 = ((u0 & 15) << 12) | (u1 << 6) | u2;
        } else {
          u0 = ((u0 & 7) << 18) | (u1 << 12) | (u2 << 6) | (heapOrArray[idx++] & 63);
        }
  
        if (u0 < 0x10000) {
          str += String.fromCharCode(u0);
        } else {
          var ch = u0 - 0x10000;
          str += String.fromCharCode(0xD800 | (ch >> 10), 0xDC00 | (ch & 0x3FF));
        }
      }
      return str;
    };
  var UTF8ToString_cache = {
  };
  
    /**
   * Given a pointer 'ptr' to a null-terminated UTF8-encoded string in the
   * emscripten HEAP, returns a copy of that string as a Javascript String object.
   *
   * @param {number} ptr
   * @param {number=} maxBytesToRead - An optional length that specifies the
   *   maximum number of bytes to read. You can omit this parameter to scan the
   *   string until the first 0 byte. If maxBytesToRead is passed, and the string
   *   at [ptr, ptr+maxBytesToReadr[ contains a null byte in the middle, then the
   *   string will cut short at that byte index.
   * @param {boolean=} ignoreNul - If true, the function will not stop on a NUL character.
   * @return {string}
   */
  var UTF8ToString = (ptr, maxBytesToRead, ignoreNul) => {
  
      // Only cache full string reads (when maxBytesToRead is omitted).
      // We use `== null` here since its shorter than `=== undefined`
      var useCache = maxBytesToRead == null && ptr >= 1024 && ptr < 142394;
      if (useCache) {
        var rtn = UTF8ToString_cache[ptr];
        if (rtn != null) {
          return rtn;
        }
      }
  
      var rtn = ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead, ignoreNul) : '';
  
      if (useCache) {
        UTF8ToString_cache[ptr] = rtn;
      }
  
      return rtn;
    };
  var ___assert_fail = (condition, filename, line, func) =>
      abort(`Assertion failed: ${UTF8ToString(condition)}, at: ` + [filename ? UTF8ToString(filename) : 'unknown filename', line, func ? UTF8ToString(func) : 'unknown function']);
  /** @type {!Uint32Array} */
  var HEAPU32;
  class ExceptionInfo {
      // excPtr - Thrown object pointer to wrap. Metadata pointer is calculated from it.
      constructor(excPtr) {
        this.excPtr = excPtr;
        this.ptr = excPtr - 24;
      }
  
      set_type(type) {
        HEAPU32[(((this.ptr)+(4))>>2)] = type;
      }
  
      get_type() {
        return HEAPU32[(((this.ptr)+(4))>>2)];
      }
  
      set_destructor(destructor) {
        HEAPU32[(((this.ptr)+(8))>>2)] = destructor;
      }
  
      get_destructor() {
        return HEAPU32[(((this.ptr)+(8))>>2)];
      }
  
      set_caught(caught) {
        caught = caught ? 1 : 0;
        HEAP8[(this.ptr)+(12)] = caught;
      }
  
      get_caught() {
        return HEAP8[(this.ptr)+(12)] != 0;
      }
  
      set_rethrown(rethrown) {
        rethrown = rethrown ? 1 : 0;
        HEAP8[(this.ptr)+(13)] = rethrown;
      }
  
      get_rethrown() {
        return HEAP8[(this.ptr)+(13)] != 0;
      }
  
      // Initialize native structure fields. Should be called once after allocated.
      init(type, destructor) {
        this.set_adjusted_ptr(0);
        this.set_type(type);
        this.set_destructor(destructor);
      }
  
      set_adjusted_ptr(adjustedPtr) {
        HEAPU32[(((this.ptr)+(16))>>2)] = adjustedPtr;
      }
  
      get_adjusted_ptr() {
        return HEAPU32[(((this.ptr)+(16))>>2)];
      }
    }
  var exceptionCaught =  [];
  var uncaughtExceptionCount = 0;
  var ___cxa_begin_catch = (ptr) => {
      var info = new ExceptionInfo(ptr);
      if (!info.get_caught()) {
        info.set_caught(true);
        uncaughtExceptionCount--;
      }
      info.set_rethrown(false);
      exceptionCaught.push(info);
      return ___cxa_get_exception_ptr(ptr);
    };
  var exceptionLast = null;
  var ___cxa_end_catch = () => {
      // Clear state flag.
      _setThrew(0, 0);
      // Call destructor if one is registered then clear it.
      var info = exceptionCaught.pop();
  
      ___cxa_decrement_exception_refcount(info.excPtr);
      exceptionLast = null; // XXX in decRef?
    };
  var setTempRet0 = (val) => __emscripten_tempret_set(val);
  var findMatchingCatch = (args) => {
      var thrown = exceptionLast?.excPtr;
      if (!thrown) {
        // just pass through the null ptr
        setTempRet0(0);
        return 0;
      }
      var info = new ExceptionInfo(thrown);
      info.set_adjusted_ptr(thrown);
      var thrownType = info.get_type();
      if (!thrownType) {
        // just pass through the thrown ptr
        setTempRet0(0);
        return thrown;
      }
  
      // can_catch receives a **, add indirection
      // The different catch blocks are denoted by different types.
      // Due to inheritance, those types may not precisely match the
      // type of the thrown object. Find one which matches, and
      // return the type of the catch block which should be called.
      for (var caughtType of args) {
        if (!caughtType || caughtType === thrownType) {
          // Catch all clause matched or exactly the same type is caught
          break;
        }
        var adjusted_ptr_addr = info.ptr + 16;
        if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
          setTempRet0(caughtType);
          return thrown;
        }
      }
      setTempRet0(thrownType);
      return thrown;
    };
  var ___cxa_find_matching_catch_2 = () => findMatchingCatch([]);
  var ___cxa_find_matching_catch_3 = (arg0) => findMatchingCatch([arg0]);
  var __Unwind_RaiseException = (ex) => {
      throw ex;
    };
  var ___cxa_rethrow = () => {
      if (!exceptionCaught.length) {
        abort('no exception to throw');
      }
      var info = exceptionCaught.at(-1);
      var ptr = info.excPtr;
      info.set_rethrown(true);
      info.set_caught(false);
      uncaughtExceptionCount++;
      ___cxa_increment_exception_refcount(ptr);
      ptr = exceptionLast = new CppException(ptr);
      __Unwind_RaiseException(ptr);
    };
  var ___cxa_throw = (ptr, type, destructor) => {
      var info = new ExceptionInfo(ptr);
      // Initialize ExceptionInfo content after it was allocated in __cxa_allocate_exception.
      info.init(type, destructor);
      ___cxa_increment_exception_refcount(ptr);
      ptr = exceptionLast = new CppException(ptr);
      uncaughtExceptionCount++;
      __Unwind_RaiseException(ptr);
    };
  var ___cxa_uncaught_exceptions = () => uncaughtExceptionCount;
  var __Unwind_Resume = (ex) => {
      throw ex;
    };
  var ___resumeException = (ptr) => {
      ptr = exceptionLast ??= new CppException(ptr);
      __Unwind_Resume(ptr);
    };
  const EINVAL = 28;
  const EACCES = 2;
  const EAGAIN = 6;
  const EBADF = 8;
  const EBUSY = 10;
  const EEXIST = 20;
  const EFBIG = 22;
  const EIO = 29;
  const EISDIR = 31;
  const ELOOP = 32;
  const EMFILE = 33;
  const EMLINK = 34;
  const ENODEV = 43;
  const ENOENT = 44;
  const ENOMEM = 48;
  const ENOSYS = 52;
  const ENOTDIR = 54;
  const ENOTEMPTY = 55;
  const ENOTTY = 59;
  const EPERM = 63;
  const ESPIPE = 70;
  const EXDEV = 75;
  const FS_MAX_OPEN_FDS = 4096;
  var FS_createDataFile = (...args) => FS.createDataFile(...args);
  var preloadPlugins = [];
  var FS_handledByPreloadPlugin = async (byteArray, fullname) => {
      // Ensure plugins are ready.
      if (typeof Browser !== 'undefined') Browser.init();
  
      for (var plugin of preloadPlugins) {
        if (plugin['canHandle'](fullname)) {
          return plugin['handle'](byteArray, fullname);
        }
      }
      // If no plugin handled this file then return the original/unmodified
      // byteArray.
      return byteArray;
    };
  var PATH = {
  isAbs:(path) => path.charAt(0) === '/',
  splitPath:(filename) => {
        var splitPathRe = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
        return splitPathRe.exec(filename).slice(1);
      },
  normalizeArray:(parts, allowAboveRoot) => {
        // if the path tries to go above the root, `up` ends up > 0
        var up = 0;
        for (var i = parts.length - 1; i >= 0; i--) {
          var last = parts[i];
          if (last === '.') {
            parts.splice(i, 1);
          } else if (last === '..') {
            parts.splice(i, 1);
            up++;
          } else if (up) {
            parts.splice(i, 1);
            up--;
          }
        }
        // if the path is allowed to go above the root, restore leading ..s
        if (allowAboveRoot) {
          for (; up; up--) {
            parts.unshift('..');
          }
        }
        return parts;
      },
  normalize:(path) => {
        var isAbsolute = PATH.isAbs(path),
            trailingSlash = path.slice(-1) === '/';
        // Normalize the path
        path = PATH.normalizeArray(path.split('/').filter((p) => !!p), !isAbsolute).join('/');
        if (!path && !isAbsolute) {
          path = '.';
        }
        if (path && trailingSlash) {
          path += '/';
        }
        return (isAbsolute ? '/' : '') + path;
      },
  dirname:(path) => {
        var result = PATH.splitPath(path),
            root = result[0],
            dir = result[1];
        if (!root && !dir) {
          // No dirname whatsoever
          return '.';
        }
        if (dir) {
          // It has a dirname, strip trailing slash
          dir = dir.slice(0, -1);
        }
        return root + dir;
      },
  basename:(path) => path && path.match(/([^\/]+|\/)\/*$/)[1],
join:(...paths) => PATH.normalize(paths.join('/')),
join2:(l, r) => PATH.normalize(l + '/' + r),
};
var PATH_FS = {
resolve:(...args) => {
      var resolvedPath = '',
        resolvedAbsolute = false;
      for (var i = args.length - 1; i >= -1 && !resolvedAbsolute; i--) {
        var path = (i >= 0) ? args[i] : FS.cwd();
        // Skip empty and invalid entries
        if (typeof path !== 'string') {
          throw new TypeError('Arguments to path.resolve must be strings');
        } else if (!path) {
          return ''; // an invalid portion invalidates the whole thing
        }
        resolvedPath = path + '/' + resolvedPath;
        resolvedAbsolute = PATH.isAbs(path);
      }
      // At this point the path should be resolved to a full absolute path, but
      // handle relative paths to be safe (might happen when process.cwd() fails)
      resolvedPath = PATH.normalizeArray(resolvedPath.split('/').filter((p) => !!p), !resolvedAbsolute).join('/');
      return ((resolvedAbsolute ? '/' : '') + resolvedPath) || '.';
    },
relative:(from, to) => {
      from = PATH_FS.resolve(from).slice(1);
      to = PATH_FS.resolve(to).slice(1);
      function trim(arr) {
        var start = 0;
        for (; start < arr.length; start++) {
          if (arr[start] !== '') break;
        }
        var end = arr.length - 1;
        for (; end >= 0; end--) {
          if (arr[end] !== '') break;
        }
        if (start > end) return [];
        return arr.slice(start, end - start + 1);
      }
      var fromParts = trim(from.split('/'));
      var toParts = trim(to.split('/'));
      var length = Math.min(fromParts.length, toParts.length);
      var samePartsLength = length;
      for (var i = 0; i < length; i++) {
        if (fromParts[i] !== toParts[i]) {
          samePartsLength = i;
          break;
        }
      }
      var outputParts = [];
      for (var i = samePartsLength; i < fromParts.length; i++) {
        outputParts.push('..');
      }
      outputParts = outputParts.concat(toParts.slice(samePartsLength));
      return outputParts.join('/');
    },
};
var dependenciesPromise = null;
var dependenciesPromiseResolve = null;
var resolveRunDependencies = async () => dependenciesPromise;
var runDependencies = 0;
var removeRunDependency = (id) => {
    runDependencies--;

    Module['monitorRunDependencies']?.(runDependencies);

    if (!runDependencies) {
      dependenciesPromiseResolve();
    }
  };
var addRunDependency = (id) => {
    if (!runDependencies) {
      dependenciesPromise = new Promise((resolve) => dependenciesPromiseResolve = resolve);
    }
    runDependencies++;

    Module['monitorRunDependencies']?.(runDependencies);

  };
var asyncLoad = async (url) => {
    var arrayBuffer = await readAsync(url);
    return new Uint8Array(arrayBuffer);
  };
var getUniqueRunDependency = (id) => {
    return id;
  };
var FS_preloadFile = async (parent, name, url, canRead = undefined, canWrite = undefined, dontCreateFile = undefined, canOwn = undefined, preFinish = undefined) => {
    // TODO we should allow people to just pass in a complete filename instead
    // of parent and name being that we just join them anyways
    var fullname = name ? PATH_FS.resolve(PATH.join2(parent, name)) : parent;
    var dep = getUniqueRunDependency(`cp ${fullname}`); // might have several active requests for the same fullname
    addRunDependency(dep);

    try {
      var byteArray = url;
      if (typeof url === 'string') {
        byteArray = await asyncLoad(url);
      }

      byteArray = await FS_handledByPreloadPlugin(byteArray, fullname);
      preFinish?.();
      if (!dontCreateFile) {
        FS_createDataFile(parent, name, byteArray, canRead, canWrite, canOwn);
      }
    } finally {
      removeRunDependency(dep);
    }
  };
var FS_createPreloadedFile = (parent, name, url, canRead = undefined, canWrite = undefined, onload = undefined, onerror = undefined, dontCreateFile = undefined, canOwn = undefined, preFinish = undefined) => {
    FS_preloadFile(parent, name, url, canRead, canWrite, dontCreateFile, canOwn, preFinish).then(onload).catch(onerror);
  };
var lengthBytesUTF8 = (str) => {
    var len = 0;
    for (var i = 0; i < str.length; ++i) {
      var u = str.codePointAt(i);
      if (u <= 0x7F) {
        len++;
      } else if (u <= 0x7FF) {
        len += 2;
      } else if (u <= 0xFFFF) {
        len += 3;
      } else {
        len += 4;
        // Gotcha: if codePoint is over 0xFFFF, it is represented as a surrogate pair in UTF-16.
        // We need to manually skip over the second code unit for correct iteration.
        i++;
      }
    }
    return len;
  };
var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => {
    // Parameter maxBytesToWrite is not optional. Negative values, 0, null,
    // undefined and false each don't write out any bytes.
    if (!(maxBytesToWrite > 0))
      return 0;

    var startIdx = outIdx;
    var endIdx = outIdx + maxBytesToWrite - 1; // -1 for string null terminator.
    for (var i = 0; i < str.length; ++i) {
      // For UTF8 byte structure, see http://en.wikipedia.org/wiki/UTF-8#Description
      // and https://www.ietf.org/rfc/rfc2279.txt
      // and https://tools.ietf.org/html/rfc3629
      var u = str.codePointAt(i);
      if (u <= 0x7F) {
        if (outIdx >= endIdx) break;
        heap[outIdx++] = u;
      } else if (u <= 0x7FF) {
        if (outIdx + 1 >= endIdx) break;
        heap[outIdx++] = 0xC0 | (u >> 6);
        heap[outIdx++] = 0x80 | (u & 63);
      } else if (u <= 0xFFFF) {
        if (outIdx + 2 >= endIdx) break;
        heap[outIdx++] = 0xE0 | (u >> 12);
        heap[outIdx++] = 0x80 | ((u >> 6) & 63);
        heap[outIdx++] = 0x80 | (u & 63);
      } else {
        if (outIdx + 3 >= endIdx) break;
        heap[outIdx++] = 0xF0 | (u >> 18);
        heap[outIdx++] = 0x80 | ((u >> 12) & 63);
        heap[outIdx++] = 0x80 | ((u >> 6) & 63);
        heap[outIdx++] = 0x80 | (u & 63);
        // Gotcha: if codePoint is over 0xFFFF, it is represented as a surrogate pair in UTF-16.
        // We need to manually skip over the second code unit for correct iteration.
        i++;
      }
    }
    // Null-terminate the pointer to the buffer.
    heap[outIdx] = 0;
    return outIdx - startIdx;
  };
/** @type {function(string, boolean=, number=)} */
  var intArrayFromString = (stringy, dontAddNull, length) => {
      var len = length > 0 ? length : lengthBytesUTF8(stringy)+1;
      var u8array = new Array(len);
      var numBytesWritten = stringToUTF8Array(stringy, u8array, 0, u8array.length);
      if (dontAddNull) u8array.length = numBytesWritten;
      return u8array;
    };
  var FS_fileDataToTypedArray = (data) => {
      if (typeof data === 'string') {
        data = intArrayFromString(data, true);
      }
      if (!data.subarray) {
        data = new Uint8Array(data);
      }
      return data;
    };
  const S_IRUGO = 292;
  const S_IWUGO = 146;
  const S_IXUGO = 73;
  var FS_getMode = (canRead, canWrite) => {
      var mode = 0;
      if (canRead) mode |= S_IRUGO | S_IXUGO;
      if (canWrite) mode |= S_IWUGO;
      return mode;
    };
  const O_APPEND = 1024;
  const O_CREAT = 64;
  const O_RDONLY = 0;
  const O_RDWR = 2;
  const O_TRUNC = 512;
  const O_WRONLY = 1;
  var FS_modeStringToFlags = (str) => {
      if (typeof str !== 'string') return str;
      var flagModes = {
        'r': O_RDONLY,
        'r+': O_RDWR,
        'w': O_TRUNC | O_CREAT | O_WRONLY,
        'w+': O_TRUNC | O_CREAT | O_RDWR,
        'a': O_APPEND | O_CREAT | O_WRONLY,
        'a+': O_APPEND | O_CREAT | O_RDWR,
      };
      var flags = flagModes[str];
      if (typeof flags === 'undefined') {
        throw new Error(`Unknown file open mode: ${str}`);
      }
      return flags;
    };
  const MAP_PRIVATE = 2;
  const SEEK_CUR = 1;
  const SEEK_END = 2;
  const S_IFDIR = 16384;
  const S_IFLNK = 40960;
  const S_IRWXUGO = 511;
  var mmapAlloc = (size) => {
      abort();
    };
  var MEMFS = {
  ops_table:null,
  mount(mount) {
        return MEMFS.createNode(null, '/', S_IFDIR | S_IRWXUGO, 0);
      },
  createNode(parent, name, mode, dev = undefined) {
        if (FS.isBlkdev(mode) || FS.isFIFO(mode)) {
          // not supported
          throw new FS.ErrnoError(EPERM);
        }
        MEMFS.ops_table ||= {
          dir: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr,
              lookup: MEMFS.node_ops.lookup,
              mknod: MEMFS.node_ops.mknod,
              rename: MEMFS.node_ops.rename,
              unlink: MEMFS.node_ops.unlink,
              rmdir: MEMFS.node_ops.rmdir,
              readdir: MEMFS.node_ops.readdir,
              symlink: MEMFS.node_ops.symlink
            },
            stream: {
              llseek: MEMFS.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr
            },
            stream: {
              llseek: MEMFS.stream_ops.llseek,
              read: MEMFS.stream_ops.read,
              write: MEMFS.stream_ops.write,
              mmap: MEMFS.stream_ops.mmap,
              msync: MEMFS.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr,
              readlink: MEMFS.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr
            },
            stream: FS.chrdev_stream_ops
          }
        };
        var node = FS.createNode(parent, name, mode, dev);
        if (FS.isDir(node.mode)) {
          node.node_ops = MEMFS.ops_table.dir.node;
          node.stream_ops = MEMFS.ops_table.dir.stream;
          node.contents = {};
        } else if (FS.isFile(node.mode)) {
          node.node_ops = MEMFS.ops_table.file.node;
          node.stream_ops = MEMFS.ops_table.file.stream;
          // The actual number of bytes used in the typed array, as opposed to
          // contents.length which gives the whole capacity.
          node.usedBytes = 0;
          // The byte data of the file is stored in a typed array.
          // Note: typed arrays are not resizable like normal JS arrays are, so
          // there is a small penalty involved for appending file writes that
          // continuously grow a file similar to std::vector capacity vs used.
          node.contents = MEMFS.emptyFileContents ??= new Uint8Array(0);
        } else if (FS.isLink(node.mode)) {
          node.node_ops = MEMFS.ops_table.link.node;
          node.stream_ops = MEMFS.ops_table.link.stream;
        } else if (FS.isChrdev(node.mode)) {
          node.node_ops = MEMFS.ops_table.chrdev.node;
          node.stream_ops = MEMFS.ops_table.chrdev.stream;
        }
        node.atime = node.mtime = node.ctime = Date.now();
        // add the new node to the parent
        if (parent) {
          parent.contents[name] = node;
          parent.atime = parent.mtime = parent.ctime = node.atime;
        }
        return node;
      },
  getFileDataAsTypedArray(node) {
        return node.contents.subarray(0, node.usedBytes); // Make sure to not return excess unused bytes.
      },
  expandFileStorage(node, newCapacity) {
        var prevCapacity = node.contents.length;
        if (prevCapacity >= newCapacity) return; // No need to expand, the storage was already large enough.
        // Don't expand strictly to the given requested limit if it's only a very
        // small increase, but instead geometrically grow capacity.
        // For small filesizes (<1MB), perform size*2 geometric increase, but for
        // large sizes, do a much more conservative size*1.125 increase to avoid
        // overshooting the allocation cap by a very large margin.
        const CAPACITY_DOUBLING_MAX = 1024 * 1024;
        newCapacity = Math.max(newCapacity, (prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2.0 : 1.125)) >>> 0);
        if (prevCapacity) newCapacity = Math.max(newCapacity, 256); // At minimum allocate 256b for each file when expanding.
        var oldContents = MEMFS.getFileDataAsTypedArray(node);
        node.contents = new Uint8Array(newCapacity); // Allocate new storage.
        node.contents.set(oldContents);
      },
  resizeFileStorage(node, newSize) {
        if (node.usedBytes == newSize) return;
        var oldContents = node.contents;
        node.contents = new Uint8Array(newSize); // Allocate new storage.
        node.contents.set(oldContents.subarray(0, Math.min(newSize, node.usedBytes))); // Copy old data over to the new storage.
        node.usedBytes = newSize;
      },
  node_ops:{
  getattr(node) {
          var attr = {};
          // device numbers reuse inode numbers.
          attr.dev = FS.isChrdev(node.mode) ? node.id : 1;
          attr.ino = node.id;
          attr.mode = node.mode;
          attr.nlink = 1;
          attr.uid = 0;
          attr.gid = 0;
          attr.rdev = node.rdev;
          if (FS.isDir(node.mode)) {
            attr.size = 4096;
          } else if (FS.isFile(node.mode)) {
            attr.size = node.usedBytes;
          } else if (FS.isLink(node.mode)) {
            attr.size = node.link.length;
          } else {
            attr.size = 0;
          }
          attr.atime = new Date(node.atime);
          attr.mtime = new Date(node.mtime);
          attr.ctime = new Date(node.ctime);
          // NOTE: In our implementation, st_blocks = Math.ceil(st_size/st_blksize),
          //       but this is not required by the standard.
          attr.blksize = 4096;
          attr.blocks = Math.ceil(attr.size / attr.blksize);
          return attr;
        },
  setattr(node, attr) {
          for (const key of ['mode', 'atime', 'mtime', 'ctime']) {
            if (attr[key] != null) {
              node[key] = attr[key];
            }
          }
          if (attr.size !== undefined) {
            MEMFS.resizeFileStorage(node, attr.size);
          }
        },
  lookup(parent, name) {
          // This error may happen quite a bit. To avoid overhead we reuse it (and
          // suffer a lack of stack info).
          if (!MEMFS.doesNotExistError) {
            MEMFS.doesNotExistError = new FS.ErrnoError(ENOENT);
            /** @suppress {checkTypes} */
            MEMFS.doesNotExistError.stack = '<generic error, no stack>';
          }
          throw MEMFS.doesNotExistError;
        },
  mknod(parent, name, mode, dev = undefined) {
          return MEMFS.createNode(parent, name, mode, dev);
        },
  rename(old_node, new_dir, new_name) {
          var new_node;
          try {
            new_node = FS.lookupNode(new_dir, new_name);
          } catch (e) {}
          if (new_node && FS.isDir(old_node.mode)) {
            // if we're overwriting a directory at new_name, make sure it's empty.
            for (var i in new_node.contents) {
              throw new FS.ErrnoError(ENOTEMPTY);
            }
          }
          // do the internal rewiring
          delete old_node.parent.contents[old_node.name];
          new_dir.contents[new_name] = old_node;
          old_node.name = new_name;
          new_dir.ctime = new_dir.mtime = old_node.parent.ctime = old_node.parent.mtime = Date.now();
        },
  unlink(parent, name) {
          delete parent.contents[name];
          parent.ctime = parent.mtime = Date.now();
        },
  rmdir(parent, name) {
          var node = FS.lookupNode(parent, name);
          for (var i in node.contents) {
            throw new FS.ErrnoError(ENOTEMPTY);
          }
          delete parent.contents[name];
          parent.ctime = parent.mtime = Date.now();
        },
  readdir(node) {
          return ['.', '..', ...Object.keys(node.contents)];
        },
  symlink(parent, newname, oldpath) {
          var node = MEMFS.createNode(parent, newname, S_IRWXUGO | S_IFLNK, 0);
          node.link = oldpath;
          return node;
        },
  readlink(node) {
          if (!FS.isLink(node.mode)) {
            throw new FS.ErrnoError(EINVAL);
          }
          return node.link;
        },
  },
  stream_ops:{
  read(stream, buffer, offset, length, position) {
          var contents = stream.node.contents;
          if (position >= stream.node.usedBytes) return 0;
          var size = Math.min(stream.node.usedBytes - position, length);
          buffer.set(contents.subarray(position, position + size), offset);
          return size;
        },
  write(stream, buffer, offset, length, position, canOwn) {
          // If the buffer is located in main memory (HEAP), and if
          // memory can grow, we can't hold on to references of the
          // memory buffer, as they may get invalidated. That means we
          // need to copy its contents.
          if (buffer.buffer === HEAP8.buffer) {
            canOwn = false;
          }
  
          if (!length) return 0;
          var node = stream.node;
          node.mtime = node.ctime = Date.now();
  
          if (canOwn) {
            node.contents = buffer.subarray(offset, offset + length);
            node.usedBytes = length;
          } else if (!node.usedBytes && !position) { // If this is a simple first write to an empty file, do a fast set since we don't need to care about old data.
            node.contents = buffer.slice(offset, offset + length);
            node.usedBytes = length;
          } else {
            MEMFS.expandFileStorage(node, position+length);
            // Use typed array write which is available.
            node.contents.set(buffer.subarray(offset, offset + length), position);
            node.usedBytes = Math.max(node.usedBytes, position + length);
          }
          return length;
        },
  llseek(stream, offset, whence) {
          var position = offset;
          if (whence === SEEK_CUR) {
            position += stream.position;
          } else if (whence === SEEK_END) {
            if (FS.isFile(stream.node.mode)) {
              position += stream.node.usedBytes;
            }
          }
          if (position < 0) {
            throw new FS.ErrnoError(EINVAL);
          }
          return position;
        },
  mmap(stream, length, position, prot, flags) {
          if (!FS.isFile(stream.node.mode)) {
            throw new FS.ErrnoError(ENODEV);
          }
          var ptr;
          var allocated;
          var contents = stream.node.contents;
          // Only make a new copy when MAP_PRIVATE is specified.
          if (!(flags & MAP_PRIVATE) && contents.buffer === HEAP8.buffer) {
            // We can't emulate MAP_SHARED when the file is not backed by the
            // buffer we're mapping to (e.g. the HEAP buffer).
            allocated = false;
            ptr = contents.byteOffset;
          } else {
            allocated = true;
            ptr = mmapAlloc(length);
            if (!ptr) {
              throw new FS.ErrnoError(ENOMEM);
            }
            if (contents) {
              // Try to avoid unnecessary slices.
              if (position > 0 || position + length < contents.length) {
                if (contents.subarray) {
                  contents = contents.subarray(position, position + length);
                } else {
                  contents = contents.slice(position, position + length);
                }
              }
              HEAP8.set(contents, ptr);
            }
          }
          return { ptr, allocated };
        },
  msync(stream, buffer, offset, length, mmapFlags) {
          MEMFS.stream_ops.write(stream, buffer, 0, length, offset, false);
          // should we check if bytesWritten and length are the same?
          return 0;
        },
  },
  };
  const NAME_MAX = 255;
  const O_ACCMODE = 2097155;
  const O_DIRECTORY = 65536;
  const O_EXCL = 128;
  const O_NOFOLLOW = 131072;
  const POLLNVAL = 32;
  const PROT_WRITE = 2;
  const SEEK_SET = 0;
  const SYMLOOP_MAX = 40;
  const S_IALLUGO = 4095;
  const S_IFBLK = 24576;
  const S_IFCHR = 8192;
  const S_IFIFO = 4096;
  const S_IFMT = 61440;
  const S_IFREG = 32768;
  const S_IFSOCK = 49152;
  const S_ISVTX = 512;
  const B38400 = 15;
  const CREAD = 128;
  const CSIZE = 48;
  const ECHO = 8;
  const ECHOCTL = 512;
  const ECHOE = 16;
  const ECHOK = 32;
  const ECHOKE = 2048;
  const ENXIO = 60;
  var FS_stdin_getChar_buffer = [];
  var FS_stdin_getChar = () => {
      if (!FS_stdin_getChar_buffer.length) {
        var result = null;
        if (ENVIRONMENT_IS_NODE) {
          // we will read data by chunks of BUFSIZE
          var BUFSIZE = 256;
          var buf = Buffer.alloc(BUFSIZE);
          var bytesRead = 0;
  
          try {
            bytesRead = fs.readSync(process.stdin.fd, buf, 0, BUFSIZE);
          } catch(e) {
            // Cross-platform differences: on Windows, reading EOF throws an
            // exception, but on other OSes, reading EOF returns 0. Uniformize
            // behavior by treating the EOF exception to return 0.
            if (e.toString().includes('EOF')) bytesRead = 0;
            else throw e;
          }
  
          if (bytesRead > 0) {
            result = buf.toString('utf-8', 0, bytesRead);
          }
        } else
        if (globalThis.window?.prompt) {
          // Browser.
          result = window.prompt('Input: ');  // returns null on cancel
          if (result !== null) {
            result += '\n';
          }
        } else
        {}
        if (!result) {
          return null;
        }
        FS_stdin_getChar_buffer = intArrayFromString(result, true);
      }
      return FS_stdin_getChar_buffer.shift();
    };
  const ICANON = 2;
  const ICRNL = 256;
  const IEXTEN = 32768;
  const IMAXBEL = 8192;
  const ISIG = 1;
  const IUTF8 = 16384;
  const IXON = 1024;
  const ONLCR = 4;
  const OPOST = 1;
  var TTY = {
  ttys:[],
  init() {
        // https://github.com/emscripten-core/emscripten/pull/1555
        // if (ENVIRONMENT_IS_NODE) {
        //   // currently, FS.init does not distinguish if process.stdin is a file or TTY
        //   // device, it always assumes it's a TTY device. because of this, we're forcing
        //   // process.stdin to UTF8 encoding to at least make stdin reading compatible
        //   // with text files until FS.init can be refactored.
        //   process.stdin.setEncoding('utf8');
        // }
      },
  shutdown() {
        // https://github.com/emscripten-core/emscripten/pull/1555
        // if (ENVIRONMENT_IS_NODE) {
        //   // inolen: any idea as to why node -e 'process.stdin.read()' wouldn't exit immediately (with process.stdin being a tty)?
        //   // isaacs: because now it's reading from the stream, you've expressed interest in it, so that read() kicks off a _read() which creates a ReadReq operation
        //   // inolen: I thought read() in that case was a synchronous operation that just grabbed some amount of buffered data if it exists?
        //   // isaacs: it is. but it also triggers a _read() call, which calls readStart() on the handle
        //   // isaacs: do process.stdin.pause() and i'd think it'd probably close the pending call
        //   process.stdin.pause();
        // }
      },
  register(dev, ops) {
        TTY.ttys[dev] = { input: [], output: [], ops: ops };
        FS.registerDevice(dev, TTY.stream_ops);
      },
  stream_ops:{
  open(stream) {
          var tty = TTY.ttys[stream.node.rdev];
          if (!tty) {
            throw new FS.ErrnoError(ENODEV);
          }
          stream.tty = tty;
          stream.seekable = false;
        },
  close(stream) {
          // flush any pending line data
          stream.tty.ops.fsync(stream.tty);
        },
  fsync(stream) {
          stream.tty.ops.fsync(stream.tty);
        },
  read(stream, buffer, offset, length, pos /* ignored */) {
          if (!stream.tty || !stream.tty.ops.get_char) {
            throw new FS.ErrnoError(ENXIO);
          }
          var bytesRead = 0;
          for (var i = 0; i < length; i++) {
            var result;
            try {
              result = stream.tty.ops.get_char(stream.tty);
            } catch (e) {
              throw new FS.ErrnoError(EIO);
            }
            if (result === undefined && !bytesRead) {
              throw new FS.ErrnoError(EAGAIN);
            }
            if (result === null || result === undefined) break;
            bytesRead++;
            buffer[offset+i] = result;
            // We currently only support canonical mode (ICANON), where
            // read(2) returns as soon as a line delimiter is read.
            if (result === 10) break;
          }
          if (bytesRead) {
            stream.node.atime = Date.now();
          }
          return bytesRead;
        },
  write(stream, buffer, offset, length, pos) {
          if (!stream.tty || !stream.tty.ops.put_char) {
            throw new FS.ErrnoError(ENXIO);
          }
          try {
            for (var i = 0; i < length; i++) {
              stream.tty.ops.put_char(stream.tty, buffer[offset+i]);
            }
          } catch (e) {
            throw new FS.ErrnoError(EIO);
          }
          if (length) {
            stream.node.mtime = stream.node.ctime = Date.now();
          }
          return i;
        },
  },
  default_tty_ops:{
  get_char(tty) {
          return FS_stdin_getChar();
        },
  put_char(tty, val) {
          if (val === null || val === 10) {
            out(UTF8ArrayToString(tty.output));
            tty.output = [];
          } else {
            if (val != 0) tty.output.push(val); // val == 0 would cut text output off in the middle.
          }
        },
  fsync(tty) {
          if (tty.output?.length > 0) {
            out(UTF8ArrayToString(tty.output));
            tty.output = [];
          }
        },
  ioctl_tcgets(tty) {
          // typical setting
          return {
            c_iflag: ICRNL | IXON | IMAXBEL | IUTF8,
            c_oflag: OPOST | ONLCR,
            c_cflag: B38400 | CSIZE | CREAD,
            c_lflag: ISIG | ICANON | ECHO | ECHOE | ECHOK | ECHOCTL | ECHOKE | IEXTEN,
            c_cc: [
              0x03, 0x1c, 0x7f, 0x15, 0x04, 0x00, 0x01, 0x00, 0x11, 0x13, 0x1a, 0x00,
              0x12, 0x0f, 0x17, 0x16, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
              0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
            ]
          };
        },
  ioctl_tcsets(tty, optional_actions, data) {
          // currently just ignore
          return 0;
        },
  ioctl_tiocgwinsz(tty) {
          return [24, 80];
        },
  },
  default_tty1_ops:{
  put_char(tty, val) {
          if (val === null || val === 10) {
            err(UTF8ArrayToString(tty.output));
            tty.output = [];
          } else {
            if (val != 0) tty.output.push(val);
          }
        },
  fsync(tty) {
          if (tty.output?.length > 0) {
            err(UTF8ArrayToString(tty.output));
            tty.output = [];
          }
        },
  },
  };
  var initRandomFill = () => {
      // This block is not needed on v19+ since crypto.getRandomValues is builtin
      if (ENVIRONMENT_IS_NODE) {
        var nodeCrypto = require('node:crypto');
        return (view) => (nodeCrypto.randomFillSync(view), 0);
      }
  
      return (view) => (crypto.getRandomValues(view), 0);
    };
  var randomFill = (view) => (randomFill = initRandomFill())(view);
  var FS = {
  root:null,
  mounts:[],
  devices:{
  },
  streams:[],
  nextInode:1,
  nameTable:[],
  currentPath:"/",
  initialized:false,
  ignorePermissions:true,
  syncFSRequests:0,
  ErrnoError:class {
        name = 'ErrnoError';
        // We set the `name` property to be able to identify `FS.ErrnoError`
        // - the `name` is a standard ECMA-262 property of error objects. Kind of good to have it anyway.
        // - when using PROXYFS, an error can come from an underlying FS
        // as different FS objects have their own FS.ErrnoError each,
        // the test `err instanceof FS.ErrnoError` won't detect an error coming from another filesystem, causing bugs.
        // we'll use the reliable test `err.name == "ErrnoError"` instead
        constructor(errno) {
          this.errno = errno;
        }
      },
  FSStream:class {
        shared = {};
        get object() {
          return this.node;
        }
        set object(val) {
          this.node = val;
        }
        get isRead() {
          return (this.flags & O_ACCMODE) !== O_WRONLY;
        }
        get isWrite() {
          return (this.flags & O_ACCMODE) !== O_RDONLY;
        }
        get isAppend() {
          return (this.flags & O_APPEND);
        }
        get flags() {
          return this.shared.flags;
        }
        set flags(val) {
          this.shared.flags = val;
        }
        get position() {
          return this.shared.position;
        }
        set position(val) {
          this.shared.position = val;
        }
      },
  FSNode:class {
        node_ops = {};
        stream_ops = {};
        readMode = S_IRUGO | S_IXUGO;
        writeMode = S_IWUGO;
        mounted = null;
        constructor(parent, name, mode, rdev) {
          if (!parent) {
            parent = this;  // root node sets parent to itself
          }
          this.parent = parent;
          this.mount = parent.mount;
          this.id = FS.nextInode++;
          this.name = name;
          this.mode = mode;
          this.rdev = rdev;
          this.atime = this.mtime = this.ctime = Date.now();
        }
        get read() {
          return (this.mode & this.readMode) === this.readMode;
        }
        set read(val) {
          val ? this.mode |= this.readMode : this.mode &= ~this.readMode;
        }
        get write() {
          return (this.mode & this.writeMode) === this.writeMode;
        }
        set write(val) {
          val ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
        }
        get isFolder() {
          return FS.isDir(this.mode);
        }
        get isDevice() {
          return FS.isChrdev(this.mode);
        }
        // The per-inode readiness wait-queue. The node carries a Set of listener
        // entries {cb}; producers (SOCKFS, PIPEFS) call notifyListeners on a
        // readiness transition, and poll()/epoll consume it. It lives on the node
        // (not the fd) so dup'd fds share one queue. Only nodes that derive real
        // readiness (sockets, pipes, and an epoll's own node) ever use this -
        // always-ready types (regular files, ttys) never register or notify.
        addListener(cb, exclusive = false) {
          var entry = {cb, exclusive};
          var listeners = (this.listeners ??= new Set());
          listeners.add(entry);
          return {listeners, entry};
        }
        notifyListeners(flags) {
          // Iterates the set without copying, which is safe ONLY under a
          // load-bearing contract that every internal listener must honour:
          //   1. A listener must not run user code synchronously (a poll waiter only
          //      resolves a Promise; an epoll registration only re-lists +
          //      re-notifies; the epoll callback only schedules a tick). User code
          //      runs on a later tick, never inside this loop.
          //   2. A listener may delete entries only from ITS OWN waiter, never from
          //      a sibling node's set that may be mid-iteration. (Deleting an entry
          //      of the set being iterated here is fine - a Set tolerates removal of
          //      a not-yet-visited entry mid-iteration; mutating a *different* node's
          //      set is fine because that set is not being iterated.)
          // Violating either gives silently skipped wakeups that are near-impossible
          // to reproduce. Any new producer/listener must preserve it.
          if (!this.listeners) return;
          // Fire every non-exclusive listener. Among EPOLLEXCLUSIVE registrations
          // (one fd watched by several epolls) wake only one, rotating round-robin
          // per node, to avoid a thundering herd. (Only epoll registrations are ever
          // exclusive; poll waiters and a node's own consumers are not.)
          var excl;
          for (var entry of this.listeners) {
            if (entry.exclusive) (excl ||= []).push(entry);
            else entry.cb(flags);
          }
          if (excl) {
            var i = (this.exclTurn || 0) % excl.length;
            this.exclTurn = i + 1;
            excl[i].cb(flags);
          }
        }
      },
  lookupPath(path, opts = {}) {
        if (!path) {
          throw new FS.ErrnoError(ENOENT);
        }
        opts.follow_mount ??= true
  
        if (!PATH.isAbs(path)) {
          path = FS.cwd() + '/' + path;
        }
  
        // limit max consecutive symlinks to SYMLOOP_MAX.
        linkloop: for (var nlinks = 0; nlinks < SYMLOOP_MAX; nlinks++) {
          // split the absolute path
          var parts = path.split('/').filter((p) => !!p);
  
          // start at the root
          var current = FS.root;
          var current_path = '/';
  
          for (var i = 0; i < parts.length; i++) {
            var islast = (i === parts.length-1);
            if (islast && opts.parent) {
              // stop resolving
              break;
            }
  
            if (parts[i] === '.') {
              continue;
            }
  
            if (parts[i] === '..') {
              current_path = PATH.dirname(current_path);
              if (FS.isRoot(current)) {
                path = current_path + '/' + parts.slice(i + 1).join('/');
                // We're making progress here, don't let many consecutive ..'s
                // lead to ELOOP
                nlinks--;
                continue linkloop;
              } else {
                current = current.parent;
              }
              continue;
            }
  
            current_path = PATH.join2(current_path, parts[i]);
            try {
              current = FS.lookupNode(current, parts[i]);
            } catch (e) {
              // if noent_okay is true, suppress a ENOENT in the last component
              // and return an object with an undefined node. This is needed for
              // resolving symlinks in the path when creating a file.
              if ((e?.errno === ENOENT) && islast && opts.noent_okay) {
                return { path: current_path };
              }
              throw e;
            }
  
            // jump to the mount's root node if this is a mountpoint
            if (FS.isMountpoint(current) && (!islast || opts.follow_mount)) {
              current = current.mounted.root;
            }
  
            // by default, lookupPath will not follow a symlink if it is the final path component.
            // setting opts.follow = true will override this behavior.
            if (FS.isLink(current.mode) && (!islast || opts.follow)) {
              if (!current.node_ops.readlink) {
                throw new FS.ErrnoError(ENOSYS);
              }
              var link = current.node_ops.readlink(current);
              if (!PATH.isAbs(link)) {
                link = PATH.dirname(current_path) + '/' + link;
              }
              path = link + '/' + parts.slice(i + 1).join('/');
              continue linkloop;
            }
          }
          return { path: current_path, node: current };
        }
        throw new FS.ErrnoError(ELOOP);
      },
  getPath(node) {
        var path;
        while (true) {
          if (FS.isRoot(node)) {
            var mount = node.mount.mountpoint;
            if (!path) return mount;
            return mount[mount.length-1] !== '/' ? `${mount}/${path}` : mount + path;
          }
          path = path ? `${node.name}/${path}` : node.name;
          node = node.parent;
        }
      },
  hashName(parentid, name) {
        var hash = 0;
  
        for (var i = 0; i < name.length; i++) {
          hash = ((hash << 5) - hash + name.charCodeAt(i)) | 0;
        }
        return ((parentid + hash) >>> 0) % FS.nameTable.length;
      },
  hashAddNode(node) {
        var hash = FS.hashName(node.parent.id, node.name);
        node.name_next = FS.nameTable[hash];
        FS.nameTable[hash] = node;
      },
  hashRemoveNode(node) {
        var hash = FS.hashName(node.parent.id, node.name);
        if (FS.nameTable[hash] === node) {
          FS.nameTable[hash] = node.name_next;
        } else {
          var current = FS.nameTable[hash];
          while (current) {
            if (current.name_next === node) {
              current.name_next = node.name_next;
              break;
            }
            current = current.name_next;
          }
        }
      },
  lookupNode(parent, name) {
        var errCode = FS.mayLookup(parent);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        var hash = FS.hashName(parent.id, name);
        for (var node = FS.nameTable[hash]; node; node = node.name_next) {
          var nodeName = node.name;
          if (node.parent.id === parent.id && nodeName === name) {
            return node;
          }
        }
        // if we failed to find it in the cache, call into the VFS
        return FS.lookup(parent, name);
      },
  createNode(parent, name, mode, rdev = undefined) {
        var node = new FS.FSNode(parent, name, mode, rdev);
  
        FS.hashAddNode(node);
  
        return node;
      },
  destroyNode(node) {
        FS.hashRemoveNode(node);
      },
  isRoot(node) {
        return node === node.parent;
      },
  isMountpoint(node) {
        return !!node.mounted;
      },
  isFile(mode) {
        return (mode & S_IFMT) === S_IFREG;
      },
  isDir(mode) {
        return (mode & S_IFMT) === S_IFDIR;
      },
  isLink(mode) {
        return (mode & S_IFMT) === S_IFLNK;
      },
  isChrdev(mode) {
        return (mode & S_IFMT) === S_IFCHR;
      },
  isBlkdev(mode) {
        return (mode & S_IFMT) === S_IFBLK;
      },
  isFIFO(mode) {
        return (mode & S_IFMT) === S_IFIFO;
      },
  isSocket(mode) {
        return (mode & S_IFSOCK) === S_IFSOCK;
      },
  flagsToPermissionString(flag) {
        var perms = ['r', 'w', 'rw'][flag & 3];
        if ((flag & O_TRUNC)) {
          perms += 'w';
        }
        return perms;
      },
  nodePermissions(node, perms) {
        if (FS.ignorePermissions) {
          return 0;
        }
        // return 0 if any user, group or owner bits are set.
        if (perms.includes('r') && !(node.mode & S_IRUGO)) {
          return EACCES;
        }
        if (perms.includes('w') && !(node.mode & S_IWUGO)) {
          return EACCES;
        }
        if (perms.includes('x') && !(node.mode & S_IXUGO)) {
          return EACCES;
        }
        return 0;
      },
  mayLookup(dir) {
        if (!FS.isDir(dir.mode)) return ENOTDIR;
        var errCode = FS.nodePermissions(dir, 'x');
        if (errCode) return errCode;
        if (!dir.node_ops.lookup) return EACCES;
        return 0;
      },
  mayCreate(dir, name) {
        if (!FS.isDir(dir.mode)) {
          return ENOTDIR;
        }
        try {
          var node = FS.lookupNode(dir, name);
          return EEXIST;
        } catch (e) {
        }
        return FS.nodePermissions(dir, 'wx');
      },
  mayDelete(dir, name, isdir) {
        var node;
        try {
          node = FS.lookupNode(dir, name);
        } catch (e) {
          return e.errno;
        }
        var errCode = FS.nodePermissions(dir, 'wx');
        if (errCode) {
          return errCode;
        }
        if (isdir) {
          if (!FS.isDir(node.mode)) {
            return ENOTDIR;
          }
          if (FS.isRoot(node) || FS.getPath(node) === FS.cwd()) {
            return EBUSY;
          }
        } else if (FS.isDir(node.mode)) {
          return EISDIR;
        }
        return 0;
      },
  mayOpen(node, flags) {
        if (!node) {
          return ENOENT;
        }
        if (FS.isLink(node.mode)) {
          return ELOOP;
        }
        var mode = FS.flagsToPermissionString(flags);
        if (FS.isDir(node.mode)) {
          // opening for write
          // TODO: check for O_SEARCH? (== search for dir only)
          if (mode !== 'r' || (flags & (O_TRUNC | O_CREAT))) {
            return EISDIR;
          }
        }
        return FS.nodePermissions(node, mode);
      },
  checkOpExists(op, err) {
        if (!op) {
          throw new FS.ErrnoError(err);
        }
        return op;
      },
  nextfd() {
        for (var fd = 0; fd <= FS_MAX_OPEN_FDS; fd++) {
          if (!FS.streams[fd]) {
            return fd;
          }
        }
        throw new FS.ErrnoError(EMFILE);
      },
  getStreamChecked(fd) {
        var stream = FS.getStream(fd);
        if (!stream) {
          throw new FS.ErrnoError(EBADF);
        }
        return stream;
      },
  getStream:(fd) => FS.streams[fd],
  createStream(stream, fd = -1) {
  
        // clone it, so we can return an instance of FSStream
        stream = Object.assign(new FS.FSStream(), stream);
        if (fd == -1) {
          fd = FS.nextfd();
        }
        stream.fd = fd;
        FS.streams[fd] = stream;
        return stream;
      },
  closeStream(fd) {
        FS.streams[fd] = null;
      },
  dupStream(origStream, fd = -1) {
        var stream = FS.createStream(origStream, fd);
        stream.stream_ops?.dup?.(stream);
        return stream;
      },
  doSetAttr(stream, node, attr) {
        var setattr = stream?.stream_ops.setattr;
        var arg = setattr ? stream : node;
        setattr ??= node.node_ops.setattr;
        FS.checkOpExists(setattr, EPERM)
        try {
          setattr(arg, attr);
        } catch (e) {
          if (e instanceof RangeError) {
            throw new FS.ErrnoError(EFBIG);
          }
          throw e;
        }
      },
  chrdev_stream_ops:{
  open(stream) {
          var device = FS.getDevice(stream.node.rdev);
          // override node's stream ops with the device's
          stream.stream_ops = device.stream_ops;
          // forward the open call
          stream.stream_ops.open?.(stream);
        },
  llseek() {
          throw new FS.ErrnoError(ESPIPE);
        },
  },
  major:(dev) => ((dev) >> 8),
  minor:(dev) => ((dev) & 0xff),
  makedev:(ma, mi) => ((ma) << 8 | (mi)),
  registerDevice(dev, ops) {
        FS.devices[dev] = { stream_ops: ops };
      },
  getDevice:(dev) => FS.devices[dev],
  getMounts(mount) {
        var mounts = [];
        var check = [mount];
  
        while (check.length) {
          var m = check.pop();
  
          mounts.push(m);
  
          check.push(...m.mounts);
        }
  
        return mounts;
      },
  syncfs(populate, callback) {
        if (typeof populate === 'function') {
          callback = populate;
          populate = false;
        }
  
        FS.syncFSRequests++;
  
        if (FS.syncFSRequests > 1) {
          err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
        }
  
        var mounts = FS.getMounts(FS.root.mount);
        var completed = 0;
  
        function doCallback(errCode) {
          FS.syncFSRequests--;
          return callback(errCode);
        }
  
        function done(errCode) {
          if (errCode) {
            if (!done.errored) {
              done.errored = true;
              return doCallback(errCode);
            }
            return;
          }
          if (++completed >= mounts.length) {
            doCallback(null);
          }
        };
  
        // sync all mounts
        for (var mount of mounts) {
          if (mount.type.syncfs) {
            mount.type.syncfs(mount, populate, done);
          } else {
            done(null);
          }
        }
      },
  mount(type, opts, mountpoint) {
        var root = mountpoint === '/';
        var pseudo = !mountpoint;
        var node;
  
        if (root && FS.root) {
          throw new FS.ErrnoError(EBUSY);
        } else if (!root && !pseudo) {
          var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
  
          mountpoint = lookup.path;  // use the absolute path
          node = lookup.node;
  
          if (FS.isMountpoint(node)) {
            throw new FS.ErrnoError(EBUSY);
          }
  
          if (!FS.isDir(node.mode)) {
            throw new FS.ErrnoError(ENOTDIR);
          }
        }
  
        var mount = {
          type,
          opts,
          mountpoint,
          mounts: []
        };
  
        // create a root node for the fs
        var mountRoot = type.mount(mount);
        mountRoot.mount = mount;
        mount.root = mountRoot;
  
        if (root) {
          FS.root = mountRoot;
        } else if (node) {
          // set as a mountpoint
          node.mounted = mount;
  
          // add the new mount to the current mount's children
          if (node.mount) {
            node.mount.mounts.push(mount);
          }
        }
  
        return mountRoot;
      },
  unmount(mountpoint) {
        var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
  
        if (!FS.isMountpoint(lookup.node)) {
          throw new FS.ErrnoError(EINVAL);
        }
  
        // destroy the nodes for this mount, and all its child mounts
        var node = lookup.node;
        var mount = node.mounted;
        var mounts = FS.getMounts(mount);
  
        for (var [hash, current] of Object.entries(FS.nameTable)) {
          while (current) {
            var next = current.name_next;
  
            if (mounts.includes(current.mount)) {
              FS.destroyNode(current);
            }
  
            current = next;
          }
        }
  
        // no longer a mountpoint
        node.mounted = null;
  
        // remove this mount from the child mounts
        var idx = node.mount.mounts.indexOf(mount);
        node.mount.mounts.splice(idx, 1);
      },
  lookup(parent, name) {
        return parent.node_ops.lookup(parent, name);
      },
  mknod(path, mode, dev) {
        var lookup = FS.lookupPath(path, { parent: true });
        var parent = lookup.node;
        var name = PATH.basename(path);
        if (!name) {
          throw new FS.ErrnoError(EINVAL);
        }
        if (name === '.' || name === '..') {
          throw new FS.ErrnoError(EEXIST);
        }
        var errCode = FS.mayCreate(parent, name);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.mknod) {
          throw new FS.ErrnoError(EPERM);
        }
        return parent.node_ops.mknod(parent, name, mode, dev);
      },
  statfs(path) {
        return FS.statfsNode(FS.lookupPath(path, {follow: true}).node);
      },
  statfsStream(stream) {
        // We keep a separate statfsStream function because noderawfs overrides
        // it. In noderawfs, stream.node is sometimes null. Instead, we need to
        // look at stream.path.
        return FS.statfsNode(stream.node);
      },
  statfsNode(node) {
        // NOTE: None of the defaults here are true. We're just returning safe and
        //       sane values. Currently nodefs and rawfs replace these defaults,
        //       other file systems leave them alone.
        var rtn = {
          bsize: 4096,
          frsize: 4096,
          blocks: 1_000_000,
          bfree: 500_000,
          bavail: 500_000,
          files: FS.nextInode,
          ffree: FS.nextInode - 1,
          fsid: 42,
          flags: 2,
          namelen: NAME_MAX,
        };
  
        if (node.node_ops.statfs) {
          Object.assign(rtn, node.node_ops.statfs(node.mount.opts.root));
        }
        return rtn;
      },
  create(path, mode = S_IRUGO | S_IWUGO) {
        mode &= S_IALLUGO;
        mode |= S_IFREG;
        return FS.mknod(path, mode, 0);
      },
  mkdir(path, mode = S_IRWXUGO) {
        mode &= S_IRWXUGO | S_ISVTX;
        mode |= S_IFDIR;
        return FS.mknod(path, mode, 0);
      },
  mkdirTree(path, mode = S_IRWXUGO) {
        var dirs = path.split('/');
        var d = '';
        for (var dir of dirs) {
          if (!dir) continue;
          if (d || PATH.isAbs(path)) d += '/';
          d += dir;
          try {
            FS.mkdir(d, mode);
          } catch(e) {
            if (e.errno != EEXIST) throw e;
          }
        }
      },
  mkdev(path, mode, dev = undefined) {
        if (typeof dev === 'undefined') {
          dev = mode;
          mode = S_IRUGO | S_IWUGO;
        }
        mode |= S_IFCHR;
        return FS.mknod(path, mode, dev);
      },
  symlink(oldpath, newpath) {
        if (!PATH_FS.resolve(oldpath)) {
          throw new FS.ErrnoError(ENOENT);
        }
        var lookup = FS.lookupPath(newpath, { parent: true });
        var parent = lookup.node;
        if (!parent) {
          throw new FS.ErrnoError(ENOENT);
        }
        var newname = PATH.basename(newpath);
        var errCode = FS.mayCreate(parent, newname);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.symlink) {
          throw new FS.ErrnoError(EPERM);
        }
        return parent.node_ops.symlink(parent, newname, oldpath);
      },
  link(oldpath, newpath, flags) {
        var lookup = FS.lookupPath(newpath, { parent: true });
        var parent = lookup.node;
        if (!parent) {
          throw new FS.ErrnoError(ENOENT);
        }
        var newname = PATH.basename(newpath);
        var errCode = FS.mayCreate(parent, newname);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        // Hardlinks are only supported by filesystem backends that provide a
        // `link` node op (e.g. NODERAWFS backed by the host). NODEFS omits it:
        // a host hardlink cannot be confined to the mount root.
        if (!parent.node_ops.link) {
          throw new FS.ErrnoError(EMLINK);
        }
        return parent.node_ops.link(parent, newname, oldpath, flags);
      },
  rename(old_path, new_path) {
        var old_dirname = PATH.dirname(old_path);
        var new_dirname = PATH.dirname(new_path);
        var old_name = PATH.basename(old_path);
        var new_name = PATH.basename(new_path);
        // parents must exist
        var lookup, old_dir, new_dir;
  
        // let the errors from non existent directories percolate up
        lookup = FS.lookupPath(old_path, { parent: true });
        old_dir = lookup.node;
        lookup = FS.lookupPath(new_path, { parent: true });
        new_dir = lookup.node;
  
        if (!old_dir || !new_dir) throw new FS.ErrnoError(ENOENT);
        // need to be part of the same mount
        if (old_dir.mount !== new_dir.mount) {
          throw new FS.ErrnoError(EXDEV);
        }
        // source must exist
        var old_node = FS.lookupNode(old_dir, old_name);
        // old path should not be an ancestor of the new path
        var relative = PATH_FS.relative(old_path, new_dirname);
        if (relative.charAt(0) !== '.') {
          throw new FS.ErrnoError(EINVAL);
        }
        // new path should not be an ancestor of the old path
        relative = PATH_FS.relative(new_path, old_dirname);
        if (relative.charAt(0) !== '.') {
          throw new FS.ErrnoError(ENOTEMPTY);
        }
        // see if the new path already exists
        var new_node;
        try {
          new_node = FS.lookupNode(new_dir, new_name);
        } catch (e) {
          // not fatal
        }
        // early out if nothing needs to change
        if (old_node === new_node) {
          return;
        }
        // we'll need to delete the old entry
        var isdir = FS.isDir(old_node.mode);
        var errCode = FS.mayDelete(old_dir, old_name, isdir);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        // need delete permissions if we'll be overwriting.
        // need create permissions if new doesn't already exist.
        errCode = new_node ?
          FS.mayDelete(new_dir, new_name, isdir) :
          FS.mayCreate(new_dir, new_name);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!old_dir.node_ops.rename) {
          throw new FS.ErrnoError(EPERM);
        }
        if (FS.isMountpoint(old_node) || (new_node && FS.isMountpoint(new_node))) {
          throw new FS.ErrnoError(EBUSY);
        }
        // if we are going to change the parent, check write permissions
        if (new_dir !== old_dir) {
          errCode = FS.nodePermissions(old_dir, 'w');
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
        }
        // remove the node from the lookup hash
        FS.hashRemoveNode(old_node);
        // do the underlying fs rename
        try {
          old_dir.node_ops.rename(old_node, new_dir, new_name);
          // The replaced node is stale now. Evict it only after the rename
          // succeeded: backends like NODEFS report node.id as st_ino.
          if (new_node) {
            FS.hashRemoveNode(new_node);
          }
          // update old node (we do this here to avoid each backend
          // needing to)
          old_node.parent = new_dir;
        } catch (e) {
          throw e;
        } finally {
          // add the node back to the hash (in case node_ops.rename
          // changed its name)
          FS.hashAddNode(old_node);
        }
      },
  rmdir(path) {
        var lookup = FS.lookupPath(path, { parent: true });
        var parent = lookup.node;
        var name = PATH.basename(path);
        var node = FS.lookupNode(parent, name);
        var errCode = FS.mayDelete(parent, name, true);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.rmdir) {
          throw new FS.ErrnoError(EPERM);
        }
        if (FS.isMountpoint(node)) {
          throw new FS.ErrnoError(EBUSY);
        }
        parent.node_ops.rmdir(parent, name);
        FS.destroyNode(node);
      },
  readdir(path) {
        var lookup = FS.lookupPath(path, { follow: true });
        var node = lookup.node;
        var readdir = FS.checkOpExists(node.node_ops.readdir, ENOTDIR);
        return readdir(node);
      },
  unlink(path) {
        var lookup = FS.lookupPath(path, { parent: true });
        var parent = lookup.node;
        if (!parent) {
          throw new FS.ErrnoError(ENOENT);
        }
        var name = PATH.basename(path);
        var node = FS.lookupNode(parent, name);
        var errCode = FS.mayDelete(parent, name, false);
        if (errCode) {
          // According to POSIX, we should map EISDIR to EPERM, but
          // we instead do what Linux does (and we must, as we use
          // the musl linux libc).
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.unlink) {
          throw new FS.ErrnoError(EPERM);
        }
        if (FS.isMountpoint(node)) {
          throw new FS.ErrnoError(EBUSY);
        }
        parent.node_ops.unlink(parent, name);
        FS.destroyNode(node);
      },
  readlink(path) {
        var lookup = FS.lookupPath(path);
        var link = lookup.node;
        if (!link) {
          throw new FS.ErrnoError(ENOENT);
        }
        if (!link.node_ops.readlink) {
          throw new FS.ErrnoError(EINVAL);
        }
        return link.node_ops.readlink(link);
      },
  stat(path, dontFollow = false) {
        var lookup = FS.lookupPath(path, { follow: !dontFollow });
        var node = lookup.node;
        var getattr = FS.checkOpExists(node.node_ops.getattr, EPERM);
        return getattr(node);
      },
  fstat(fd) {
        var stream = FS.getStreamChecked(fd);
        var node = stream.node;
        var getattr = stream.stream_ops.getattr;
        var arg = getattr ? stream : node;
        getattr ??= node.node_ops.getattr;
        FS.checkOpExists(getattr, EPERM)
        return getattr(arg);
      },
  lstat(path) {
        return FS.stat(path, true);
      },
  doChmod(stream, node, mode, dontFollow = false) {
        FS.doSetAttr(stream, node, {
          mode: (mode & S_IALLUGO) | (node.mode & ~S_IALLUGO),
          ctime: Date.now(),
          dontFollow
        });
      },
  chmod(path, mode, dontFollow = false) {
        var node;
        if (typeof path === 'string') {
          var lookup = FS.lookupPath(path, { follow: !dontFollow });
          node = lookup.node;
        } else {
          node = path;
        }
        FS.doChmod(null, node, mode, dontFollow);
      },
  lchmod(path, mode) {
        FS.chmod(path, mode, true);
      },
  fchmod(fd, mode) {
        var stream = FS.getStreamChecked(fd);
        FS.doChmod(stream, stream.node, mode, false);
      },
  doChown(stream, node, dontFollow = false) {
        FS.doSetAttr(stream, node, {
          timestamp: Date.now(),
          dontFollow
          // we ignore the uid / gid for now
        });
      },
  chown(path, uid, gid, dontFollow = false) {
        var node;
        if (typeof path === 'string') {
          var lookup = FS.lookupPath(path, { follow: !dontFollow });
          node = lookup.node;
        } else {
          node = path;
        }
        FS.doChown(null, node, dontFollow);
      },
  lchown(path, uid, gid) {
        FS.chown(path, uid, gid, true);
      },
  fchown(fd, uid, gid) {
        var stream = FS.getStreamChecked(fd);
        FS.doChown(stream, stream.node, false);
      },
  doTruncate(stream, node, len) {
        if (FS.isDir(node.mode)) {
          throw new FS.ErrnoError(EISDIR);
        }
        if (!FS.isFile(node.mode)) {
          throw new FS.ErrnoError(EINVAL);
        }
        var errCode = FS.nodePermissions(node, 'w');
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        FS.doSetAttr(stream, node, {
          size: len,
          timestamp: Date.now()
        });
      },
  truncate(path, len) {
        if (len < 0) {
          throw new FS.ErrnoError(EINVAL);
        }
        var node;
        if (typeof path === 'string') {
          var lookup = FS.lookupPath(path, { follow: true });
          node = lookup.node;
        } else {
          node = path;
        }
        FS.doTruncate(null, node, len);
      },
  ftruncate(fd, len) {
        var stream = FS.getStreamChecked(fd);
        if (len < 0 || (stream.flags & O_ACCMODE) === O_RDONLY) {
          throw new FS.ErrnoError(EINVAL);
        }
        FS.doTruncate(stream, stream.node, len);
      },
  utime(path, atime, mtime, dontFollow = false) {
        var lookup = FS.lookupPath(path, { follow: !dontFollow });
        FS.doSetAttr(null, lookup.node, {
          atime: atime,
          mtime: mtime,
          dontFollow
        });
      },
  open(path, flags, mode = S_IRUGO | S_IWUGO) {
        if (path === '') {
          throw new FS.ErrnoError(ENOENT);
        }
        flags = FS_modeStringToFlags(flags);
        if ((flags & O_CREAT)) {
          mode = (mode & S_IALLUGO) | S_IFREG;
        } else {
          mode = 0;
        }
        var node;
        var isDirPath;
        if (typeof path === 'object') {
          node = path;
        } else {
          isDirPath = path.endsWith('/');
          // noent_okay makes it so that if the final component of the path
          // doesn't exist, lookupPath returns `node: undefined`. `path` will be
          // updated to point to the target of all symlinks.
          ({node, path} = FS.lookupPath(path, {
            follow: !(flags & O_NOFOLLOW),
            noent_okay: true
          }));
        }
        // perhaps we need to create the node
        var created = false;
        if ((flags & O_CREAT)) {
          if (node) {
            // if O_CREAT and O_EXCL are set, error out if the node already exists
            if ((flags & O_EXCL)) {
              throw new FS.ErrnoError(EEXIST);
            }
          } else if (isDirPath) {
            throw new FS.ErrnoError(EISDIR);
          } else {
            // node doesn't exist, try to create it
            // Ignore the permission bits here to ensure we can `open` this new
            // file below. We use chmod below to apply the permissions once the
            // file is open.
            node = FS.mknod(path, mode | S_IRWXUGO, 0);
            created = true;
          }
        }
        if (!node) {
          throw new FS.ErrnoError(ENOENT);
        }
        // can't truncate a device
        if (FS.isChrdev(node.mode)) {
          flags &= ~O_TRUNC;
        }
        // if asked only for a directory, then this must be one
        if ((flags & O_DIRECTORY) && !FS.isDir(node.mode)) {
          throw new FS.ErrnoError(ENOTDIR);
        }
        // check permissions, if this is not a file we just created now (it is ok to
        // create and write to a file with read-only permissions; it is read-only
        // for later use)
        if (!created) {
          var errCode = FS.mayOpen(node, flags);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
        }
        // do truncation if necessary
        if ((flags & O_TRUNC) && !created) {
          FS.truncate(node, 0);
        }
        // we've already handled these, don't pass down to the underlying vfs
        flags &= ~(O_EXCL | O_TRUNC | O_NOFOLLOW);
  
        // register the stream with the filesystem
        var stream = FS.createStream({
          node,
          path: FS.getPath(node),  // we want the absolute path to the node
          flags,
          seekable: true,
          position: 0,
          stream_ops: node.stream_ops,
          // used by the file family libc calls (fopen, fwrite, ferror, etc.)
          ungotten: [],
          error: false
        });
        // call the new stream's open function
        if (stream.stream_ops.open) {
          stream.stream_ops.open(stream);
        }
        if (created) {
          FS.chmod(node, mode & S_IRWXUGO);
        }
        return stream;
      },
  close(stream) {
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(EBADF);
        }
        if (stream.getdents) stream.getdents = null; // free readdir state
        // The fd is going away: wake anything waiting on it (poll/epoll) with
        // POLLNVAL so a blocking wait unblocks and an epoll registration is evicted
        // on its next derive. Only sockets/pipes/epoll ever carry a wait-queue, so
        // for every other stream (incl. nodeless noderawfs stdio) this is a no-op.
        stream.node?.notifyListeners(POLLNVAL);
        try {
          if (stream.stream_ops.close) {
            stream.stream_ops.close(stream);
          }
        } catch (e) {
          throw e;
        } finally {
          FS.closeStream(stream.fd);
        }
        stream.fd = null;
      },
  isClosed(stream) {
        return stream.fd === null;
      },
  llseek(stream, offset, whence) {
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(EBADF);
        }
        if (!stream.seekable || !stream.stream_ops.llseek) {
          throw new FS.ErrnoError(ESPIPE);
        }
        if (whence != SEEK_SET && whence != SEEK_CUR && whence != SEEK_END) {
          throw new FS.ErrnoError(EINVAL);
        }
        stream.position = stream.stream_ops.llseek(stream, offset, whence);
        stream.ungotten = [];
        return stream.position;
      },
  read(stream, buffer, offset, length, position = undefined) {
        if (length < 0 || position < 0) {
          throw new FS.ErrnoError(EINVAL);
        }
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(EBADF);
        }
        if ((stream.flags & O_ACCMODE) === O_WRONLY) {
          throw new FS.ErrnoError(EBADF);
        }
        if (FS.isDir(stream.node.mode)) {
          throw new FS.ErrnoError(EISDIR);
        }
        if (!stream.stream_ops.read) {
          throw new FS.ErrnoError(EINVAL);
        }
        var seeking = typeof position !== 'undefined';
        if (!seeking) {
          position = stream.position;
        } else if (!stream.seekable) {
          throw new FS.ErrnoError(ESPIPE);
        }
        var bytesRead = stream.stream_ops.read(stream, buffer, offset, length, position);
        if (!seeking) stream.position += bytesRead;
        return bytesRead;
      },
  write(stream, buffer, offset, length, position = undefined, canOwn = undefined) {
        if (length < 0 || position < 0) {
          throw new FS.ErrnoError(EINVAL);
        }
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(EBADF);
        }
        if ((stream.flags & O_ACCMODE) === O_RDONLY) {
          throw new FS.ErrnoError(EBADF);
        }
        if (FS.isDir(stream.node.mode)) {
          throw new FS.ErrnoError(EISDIR);
        }
        if (!stream.stream_ops.write) {
          throw new FS.ErrnoError(EINVAL);
        }
        if (stream.seekable && stream.flags & O_APPEND) {
          // seek to the end before writing in append mode
          FS.llseek(stream, 0, SEEK_END);
        }
        var seeking = typeof position !== 'undefined';
        if (!seeking) {
          position = stream.position;
        } else if (!stream.seekable) {
          throw new FS.ErrnoError(ESPIPE);
        }
        var bytesWritten = stream.stream_ops.write(stream, buffer, offset, length, position, canOwn);
        if (!seeking) stream.position += bytesWritten;
        return bytesWritten;
      },
  mmap(stream, length, position, prot, flags) {
        // User requests writing to file (prot & PROT_WRITE != 0).
        // Checking if we have permissions to write to the file unless
        // MAP_PRIVATE flag is set. According to POSIX spec it is possible
        // to write to file opened in read-only mode with MAP_PRIVATE flag,
        // as all modifications will be visible only in the memory of
        // the current process.
        if ((prot & PROT_WRITE)
            && !(flags & MAP_PRIVATE)
            && (stream.flags & O_ACCMODE) !== O_RDWR) {
          throw new FS.ErrnoError(EACCES);
        }
        if ((stream.flags & O_ACCMODE) === O_WRONLY) {
          throw new FS.ErrnoError(EACCES);
        }
        if (!stream.stream_ops.mmap) {
          throw new FS.ErrnoError(ENODEV);
        }
        if (!length) {
          throw new FS.ErrnoError(EINVAL);
        }
        return stream.stream_ops.mmap(stream, length, position, prot, flags);
      },
  msync(stream, buffer, offset, length, mmapFlags) {
        if (!stream.stream_ops.msync) {
          return 0;
        }
        return stream.stream_ops.msync(stream, buffer, offset, length, mmapFlags);
      },
  ioctl(stream, cmd, arg) {
        if (!stream.stream_ops.ioctl) {
          throw new FS.ErrnoError(ENOTTY);
        }
        return stream.stream_ops.ioctl(stream, cmd, arg);
      },
  readFile(path, opts = {}) {
        opts.flags ??= O_RDONLY;
        opts.encoding ??= 'binary';
        if (opts.encoding !== 'utf8' && opts.encoding !== 'binary') {
          abort(`Invalid encoding type "${opts.encoding}"`);
        }
        var stream = FS.open(path, opts.flags);
        var stat = FS.stat(path);
        var length = stat.size;
        var buf = new Uint8Array(length);
        FS.read(stream, buf, 0, length, 0);
        if (opts.encoding === 'utf8') {
          buf = UTF8ArrayToString(buf);
        }
        FS.close(stream);
        return buf;
      },
  writeFile(path, data, opts = {}) {
        opts.flags ??= O_TRUNC | O_CREAT | O_WRONLY;
        var stream = FS.open(path, opts.flags, opts.mode);
        data = FS_fileDataToTypedArray(data);
        FS.write(stream, data, 0, data.byteLength, undefined, opts.canOwn);
        FS.close(stream);
      },
  cwd:() => FS.currentPath,
  chdir(path) {
        var lookup = FS.lookupPath(path, { follow: true });
        if (lookup.node === null) {
          throw new FS.ErrnoError(ENOENT);
        }
        if (!FS.isDir(lookup.node.mode)) {
          throw new FS.ErrnoError(ENOTDIR);
        }
        var errCode = FS.nodePermissions(lookup.node, 'x');
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        FS.currentPath = lookup.path;
      },
  createDefaultDirectories() {
        FS.mkdir('/tmp');
        FS.mkdir('/home');
        FS.mkdir('/home/web_user');
      },
  createDefaultDevices() {
        // create /dev
        FS.mkdir('/dev');
        // setup /dev/null
        FS.registerDevice(FS.makedev(1, 3), {
          read: () => 0,
          write: (stream, buffer, offset, length, pos) => length,
          llseek: () => 0,
        });
        FS.mkdev('/dev/null', FS.makedev(1, 3));
        // setup /dev/tty and /dev/tty1
        // stderr needs to print output using err() rather than out()
        // so we register a second tty just for it.
        TTY.register(FS.makedev(5, 0), TTY.default_tty_ops);
        TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops);
        FS.mkdev('/dev/tty', FS.makedev(5, 0));
        FS.mkdev('/dev/tty1', FS.makedev(6, 0));
        // setup /dev/[u]random
        // use a buffer to avoid overhead of individual crypto calls per byte
        var randomBuffer = new Uint8Array(1024), randomLeft = 0;
        var randomByte = () => {
          if (!randomLeft) {
            randomFill(randomBuffer);
            randomLeft = randomBuffer.byteLength;
          }
          return randomBuffer[--randomLeft];
        };
        FS.createDevice('/dev', 'random', randomByte);
        FS.createDevice('/dev', 'urandom', randomByte);
        // we're not going to emulate the actual shm device,
        // just create the tmp dirs that reside in it commonly
        FS.mkdir('/dev/shm');
        FS.mkdir('/dev/shm/tmp');
      },
  createSpecialDirectories() {
        // create /proc/self/fd which allows /proc/self/fd/6 => readlink gives the
        // name of the stream for fd 6 (see test_unistd_ttyname)
        FS.mkdir('/proc');
        var proc_self = FS.mkdir('/proc/self');
        FS.mkdir('/proc/self/fd');
        FS.mount({
          mount() {
            var node = FS.createNode(proc_self, 'fd', S_IFDIR | S_IRWXUGO, S_IXUGO);
            node.stream_ops = {
              llseek: MEMFS.stream_ops.llseek,
            };
            node.node_ops = {
              lookup(parent, name) {
                var fd = +name;
                var stream = FS.getStreamChecked(fd);
                var ret = {
                  parent: null,
                  mount: { mountpoint: 'fake' },
                  node_ops: { readlink: () => stream.path },
                  id: fd + 1,
                };
                ret.parent = ret; // make it look like a simple root node
                return ret;
              },
              readdir() {
                return Array.from(FS.streams.entries())
                  .filter(([k, v]) => v)
                  .map(([k, v]) => k.toString());
              }
            };
            return node;
          }
        }, {}, '/proc/self/fd');
      },
  createStandardStreams(input, output, error) {
        // TODO deprecate the old functionality of a single
        // input / output callback and that utilizes FS.createDevice
        // and instead require a unique set of stream ops
  
        // by default, we symlink the standard streams to the
        // default tty devices. however, if the standard streams
        // have been overwritten we create a unique device for
        // them instead.
        if (input) {
          FS.createDevice('/dev', 'stdin', input);
        } else {
          FS.symlink('/dev/tty', '/dev/stdin');
        }
        if (output) {
          FS.createDevice('/dev', 'stdout', null, output);
        } else {
          FS.symlink('/dev/tty', '/dev/stdout');
        }
        if (error) {
          FS.createDevice('/dev', 'stderr', null, error);
        } else {
          FS.symlink('/dev/tty1', '/dev/stderr');
        }
  
        // open default streams for the stdin, stdout and stderr devices
        var stdin = FS.open('/dev/stdin', O_RDONLY);
        var stdout = FS.open('/dev/stdout', O_WRONLY);
        var stderr = FS.open('/dev/stderr', O_WRONLY);
      },
  staticInit() {
        FS.nameTable.length = 4096;
  
        FS.mount(MEMFS, {}, '/');
  
        FS.createDefaultDirectories();
        FS.createDefaultDevices();
        FS.createSpecialDirectories();
      },
  init(input = undefined, output = undefined, error = undefined) {
        FS.initialized = true;
  
        // Allow Module.stdin etc. to provide defaults, if none explicitly passed to us here
        input ??= Module['stdin'];
        output ??= Module['stdout'];
        error ??= Module['stderr'];
  
        FS.createStandardStreams(input, output, error);
      },
  quit() {
        FS.initialized = false;
        // force-flush all streams, so we get musl std streams printed out
        // close all of our streams
        for (var stream of FS.streams) {
          if (stream) {
            FS.close(stream);
          }
        }
      },
  analyzePath(path, dontResolveLastLink = false) {
        // operate from within the context of the symlink's target
        try {
          var lookup = FS.lookupPath(path, { follow: !dontResolveLastLink });
          path = lookup.path;
        } catch (e) {
        }
        var ret = {
          isRoot: false, exists: false, error: 0, name: null, path: null, object: null,
          parentExists: false, parentPath: null, parentObject: null
        };
        try {
          var lookup = FS.lookupPath(path, { parent: true });
          ret.parentExists = true;
          ret.parentPath = lookup.path;
          ret.parentObject = lookup.node;
          ret.name = PATH.basename(path);
          lookup = FS.lookupPath(path, { follow: !dontResolveLastLink });
          ret.exists = true;
          ret.path = lookup.path;
          ret.object = lookup.node;
          ret.name = lookup.node.name;
          ret.isRoot = lookup.path === '/';
        } catch (e) {
          ret.error = e.errno;
        };
        return ret;
      },
  createPath(parent, path, canRead = undefined, canWrite = undefined) {
        parent = typeof parent === 'string' ? parent : FS.getPath(parent);
        var parts = path.split('/').reverse();
        while (parts.length) {
          var part = parts.pop();
          if (!part) continue;
          var current = PATH.join2(parent, part);
          try {
            FS.mkdir(current);
          } catch (e) {
            if (e.errno != EEXIST) throw e;
          }
          parent = current;
        }
        return current;
      },
  createFile(parent, name, properties, canRead = undefined, canWrite = undefined) {
        var path = PATH.join2(typeof parent === 'string' ? parent : FS.getPath(parent), name);
        var mode = FS_getMode(canRead, canWrite);
        return FS.create(path, mode);
      },
  createDataFile(parent, name, data = undefined, canRead = undefined, canWrite = undefined, canOwn = undefined) {
        var path = name;
        if (parent) {
          parent = typeof parent === 'string' ? parent : FS.getPath(parent);
          path = name ? PATH.join2(parent, name) : parent;
        }
        var mode = FS_getMode(canRead, canWrite);
        var node = FS.create(path, mode);
        if (data) {
          data = FS_fileDataToTypedArray(data);
          // make sure we can write to the file
          FS.chmod(node, mode | S_IWUGO);
          var stream = FS.open(node, O_TRUNC | O_CREAT | O_WRONLY);
          FS.write(stream, data, 0, data.length, 0, canOwn);
          FS.close(stream);
          FS.chmod(node, mode);
        }
      },
  createDevice(parent, name, input = undefined, output = undefined) {
        var path = PATH.join2(typeof parent === 'string' ? parent : FS.getPath(parent), name);
        var mode = FS_getMode(!!input, !!output);
        FS.createDevice.major ??= 64;
        var dev = FS.makedev(FS.createDevice.major++, 0);
        // Create a fake device that a set of stream ops to emulate
        // the old behavior.
        FS.registerDevice(dev, {
          open(stream) {
            stream.seekable = false;
          },
          close(stream) {
            // flush any pending line data
            if (output?.buffer?.length) {
              output(10);
            }
          },
          read(stream, buffer, offset, length, pos /* ignored */) {
            var bytesRead = 0;
            for (var i = 0; i < length; i++) {
              var result;
              try {
                result = input();
              } catch (e) {
                throw new FS.ErrnoError(EIO);
              }
              if (result === undefined && !bytesRead) {
                throw new FS.ErrnoError(EAGAIN);
              }
              if (result === null || result === undefined) break;
              bytesRead++;
              buffer[offset+i] = result;
            }
            if (bytesRead) {
              stream.node.atime = Date.now();
            }
            return bytesRead;
          },
          write(stream, buffer, offset, length, pos) {
            for (var i = 0; i < length; i++) {
              try {
                output(buffer[offset+i]);
              } catch (e) {
                throw new FS.ErrnoError(EIO);
              }
            }
            if (length) {
              stream.node.mtime = stream.node.ctime = Date.now();
            }
            return i;
          }
        });
        return FS.mkdev(path, mode, dev);
      },
  forceLoadFile(obj) {
        if (obj.isDevice || obj.isFolder || obj.link || obj.contents) return true;
        if (globalThis.XMLHttpRequest) {
          abort('Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.');
        } else { // Command-line.
          try {
            obj.contents = readBinary(obj.url);
          } catch (e) {
            throw new FS.ErrnoError(EIO);
          }
        }
      },
  createLazyFile(parent, name, url, canRead = undefined, canWrite = undefined) {
        // Lazy chunked Uint8Array (implements get and length from Uint8Array).
        // Actual getting is abstracted away for eventual reuse.
        class LazyUint8Array {
          lengthKnown = false;
          chunks = []; // Loaded chunks. Index is the chunk number
          get(idx) {
            if (idx > this.length-1 || idx < 0) {
              return undefined;
            }
            var chunkOffset = idx % this.chunkSize;
            var chunkNum = (idx / this.chunkSize)|0;
            return this.getter(chunkNum)[chunkOffset];
          }
          setDataGetter(getter) {
            this.getter = getter;
          }
          cacheLength() {
            // Find length
            var xhr = new XMLHttpRequest();
            xhr.open('HEAD', url, false);
            xhr.send(null);
            if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) abort(`Couldn't load ${url}. Status: ${xhr.status}`);
            var datalength = Number(xhr.getResponseHeader('Content-length'));
            var header;
            var hasByteServing = (header = xhr.getResponseHeader('Accept-Ranges')) && header === 'bytes';
            var usesGzip = (header = xhr.getResponseHeader('Content-Encoding')) && header === 'gzip';
  
            var chunkSize = 1024*1024; // Chunk size in bytes
  
            if (!hasByteServing) chunkSize = datalength;
  
            // Function to get a range from the remote URL.
            var doXHR = (from, to) => {
              if (from > to) abort(`invalid range (${from}, ${to}) or no bytes requested!`);
              if (to > datalength-1) abort(`only ${datalength} bytes available! programmer error!`);
  
              // TODO: Use mozResponseArrayBuffer, responseStream, etc. if available.
              var xhr = new XMLHttpRequest();
              xhr.open('GET', url, false);
              if (datalength !== chunkSize) xhr.setRequestHeader('Range', `bytes=${from}-${to}`);
  
              // Some hints to the browser that we want binary data.
              xhr.responseType = 'arraybuffer';
              if (xhr.overrideMimeType) {
                xhr.overrideMimeType('text/plain; charset=x-user-defined');
              }
  
              xhr.send(null);
              if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) abort(`Couldn't load ${url}. Status: ${xhr.status}`);
              if (xhr.response !== undefined) {
                return new Uint8Array(/** @type{Array<number>} */(xhr.response || []));
              }
              return intArrayFromString(xhr.responseText ?? '', true);
            };
            var lazyArray = this;
            lazyArray.setDataGetter((chunkNum) => {
              var start = chunkNum * chunkSize;
              var end = (chunkNum+1) * chunkSize - 1; // including this byte
              end = Math.min(end, datalength-1); // if datalength-1 is selected, this is the last block
              if (typeof lazyArray.chunks[chunkNum] === 'undefined') {
                lazyArray.chunks[chunkNum] = doXHR(start, end);
              }
              if (typeof lazyArray.chunks[chunkNum] === 'undefined') abort('doXHR failed!');
              return lazyArray.chunks[chunkNum];
            });
  
            if (usesGzip || !datalength) {
              // if the server uses gzip or doesn't supply the length, we have to download the whole file to get the (uncompressed) length
              chunkSize = datalength = 1; // this will force getter(0)/doXHR do download the whole file
              datalength = this.getter(0).length;
              chunkSize = datalength;
              out('LazyFiles on gzip forces download of the whole file when length is accessed');
            }
  
            this._length = datalength;
            this._chunkSize = chunkSize;
            this.lengthKnown = true;
          }
          get length() {
            if (!this.lengthKnown) {
              this.cacheLength();
            }
            return this._length;
          }
          get chunkSize() {
            if (!this.lengthKnown) {
              this.cacheLength();
            }
            return this._chunkSize;
          }
        }
  
        if (globalThis.XMLHttpRequest) {
          if (!ENVIRONMENT_IS_WORKER) abort('Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc');
          var lazyArray = new LazyUint8Array();
          var properties = { isDevice: false, contents: lazyArray };
        } else {
          var properties = { isDevice: false, url: url };
        }
  
        var node = FS.createFile(parent, name, properties, canRead, canWrite);
        // This is a total hack, but I want to get this lazy file code out of the
        // core of MEMFS. If we want to keep this lazy file concept I feel it should
        // be its own thin LAZYFS proxying calls to MEMFS.
        if (properties.contents) {
          node.contents = properties.contents;
        } else if (properties.url) {
          node.contents = null;
          node.url = properties.url;
        }
        // Add a function that defers querying the file size until it is asked the first time.
        Object.defineProperties(node, {
          usedBytes: {
            get: function() { return this.contents.length; }
          }
        });
        // override each stream op with one that tries to force load the lazy file first
        var stream_ops = {};
        for (const [key, fn] of Object.entries(node.stream_ops)) {
          stream_ops[key] = (...args) => {
            FS.forceLoadFile(node);
            return fn(...args);
          };
        }
        function writeChunks(stream, buffer, offset, length, position) {
          var contents = stream.node.contents;
          if (position >= contents.length)
            return 0;
          var size = Math.min(contents.length - position, length);
          if (contents.slice) { // normal array
            for (var i = 0; i < size; i++) {
              buffer[offset + i] = contents[position + i];
            }
          } else {
            for (var i = 0; i < size; i++) { // LazyUint8Array from sync binary XHR
              buffer[offset + i] = contents.get(position + i);
            }
          }
          return size;
        }
        // use a custom read function
        stream_ops.read = (stream, buffer, offset, length, position) => {
          FS.forceLoadFile(node);
          return writeChunks(stream, buffer, offset, length, position)
        };
        // use a custom mmap function
        stream_ops.mmap = (stream, length, position, prot, flags) => {
          FS.forceLoadFile(node);
          var ptr = mmapAlloc(length);
          if (!ptr) {
            throw new FS.ErrnoError(ENOMEM);
          }
          writeChunks(stream, HEAP8, ptr, length, position);
          return { ptr, allocated: true };
        };
        node.stream_ops = stream_ops;
        return node;
      },
  };
  const F_DUPFD = 0;
  const F_GETFD = 1;
  const F_GETFL = 3;
  const F_GETLK = 12;
  const F_SETFD = 2;
  const F_SETFL = 4;
  const F_SETLK = 13;
  const F_SETLKW = 14;
  const F_UNLCK = 2;
  /** @type {!Int16Array} */
  var HEAP16;
  const O_ASYNC = 8192;
  const O_DIRECT = 16384;
  const O_NOATIME = 262144;
  const O_NONBLOCK = 2048;
  const AT_FDCWD = -100;
  /** @type {!Int32Array} */
  var HEAP32;
  /** not-@type {!BigInt64Array} */
  var HEAP64;
  var SYSCALLS = {
  currentUmask:18,
  calculateAt(dirfd, path, allowEmpty = false) {
        if (PATH.isAbs(path)) {
          return path;
        }
        // relative path
        var dir;
        if (dirfd === AT_FDCWD) {
          dir = FS.cwd();
        } else {
          var dirstream = SYSCALLS.getStreamFromFD(dirfd);
          dir = dirstream.path;
        }
        if (path.length == 0) {
          if (!allowEmpty) {
            throw new FS.ErrnoError(ENOENT);;
          }
          return dir;
        }
        return dir + '/' + path;
      },
  writeStat(buf, stat) {
        HEAPU32[((buf)>>2)] = stat.dev;
        HEAPU32[(((buf)+(4))>>2)] = stat.mode;
        HEAPU32[(((buf)+(8))>>2)] = stat.nlink;
        HEAPU32[(((buf)+(12))>>2)] = stat.uid;
        HEAPU32[(((buf)+(16))>>2)] = stat.gid;
        HEAPU32[(((buf)+(20))>>2)] = stat.rdev;
        HEAP64[(((buf)+(24))>>3)] = BigInt(stat.size);
        HEAP32[(((buf)+(32))>>2)] = 4096;
        HEAP32[(((buf)+(36))>>2)] = stat.blocks;
        var atime = stat.atime.getTime();
        var mtime = stat.mtime.getTime();
        var ctime = stat.ctime.getTime();
        HEAP64[(((buf)+(40))>>3)] = BigInt(Math.floor(atime / 1000));
        HEAPU32[(((buf)+(48))>>2)] = (atime % 1000) * 1000 * 1000;
        HEAP64[(((buf)+(56))>>3)] = BigInt(Math.floor(mtime / 1000));
        HEAPU32[(((buf)+(64))>>2)] = (mtime % 1000) * 1000 * 1000;
        HEAP64[(((buf)+(72))>>3)] = BigInt(Math.floor(ctime / 1000));
        HEAPU32[(((buf)+(80))>>2)] = (ctime % 1000) * 1000 * 1000;
        HEAP64[(((buf)+(88))>>3)] = BigInt(stat.ino);
        return 0;
      },
  writeStatFs(buf, stats) {
        HEAPU32[(((buf)+(4))>>2)] = stats.bsize;
        HEAPU32[(((buf)+(60))>>2)] = stats.bsize;
        HEAP64[(((buf)+(8))>>3)] = BigInt(stats.blocks);
        HEAP64[(((buf)+(16))>>3)] = BigInt(stats.bfree);
        HEAP64[(((buf)+(24))>>3)] = BigInt(stats.bavail);
        HEAP64[(((buf)+(32))>>3)] = BigInt(stats.files);
        HEAP64[(((buf)+(40))>>3)] = BigInt(stats.ffree);
        HEAPU32[(((buf)+(48))>>2)] = stats.fsid;
        HEAPU32[(((buf)+(64))>>2)] = stats.flags;  // ST_NOSUID
        HEAPU32[(((buf)+(56))>>2)] = stats.namelen;
      },
  doMsync(addr, stream, len, flags, offset) {
        if (!FS.isFile(stream.node.mode)) {
          throw new FS.ErrnoError(ENODEV);
        }
        if (flags & MAP_PRIVATE) {
          // MAP_PRIVATE calls need not to be synced back to underlying fs
          return 0;
        }
        var buffer = HEAPU8.subarray(addr, addr + len);
        FS.msync(stream, buffer, offset, len, flags);
      },
  getStreamFromFD(fd) {
        var stream = FS.getStreamChecked(fd);
        return stream;
      },
  varargs:undefined,
  getStr(ptr) {
        var ret = UTF8ToString(ptr);
        return ret;
      },
  };
  var syscallGetVarargI = () => {
      // the `+` prepended here is necessary to convince the JSCompiler that varargs is indeed a number.
      var ret = HEAP32[((+SYSCALLS.varargs)>>2)];
      SYSCALLS.varargs += 4;
      return ret;
    };
  function ___syscall_fcntl64(fd, cmd, varargs) {
  SYSCALLS.varargs = varargs;
  try {
  
      var stream = SYSCALLS.getStreamFromFD(fd);
      switch (cmd) {
        case F_DUPFD: {
          var arg = syscallGetVarargI();
          if (arg < 0) {
            return -EINVAL;
          }
          while (FS.streams[arg]) {
            arg++;
          }
          var newStream;
          newStream = FS.dupStream(stream, arg);
          return newStream.fd;
        }
        case F_GETFD:
        case F_SETFD:
          return 0;  // FD_CLOEXEC makes no sense for a single process.
        case F_GETFL:
          return stream.flags;
        case F_SETFL: {
          var arg = syscallGetVarargI();
          var mask = O_APPEND | O_ASYNC | O_DIRECT | O_NOATIME | O_NONBLOCK;
          stream.flags = (stream.flags & ~mask) | (arg & mask);
          return 0;
        }
        case F_GETLK: {
          var arg = syscallGetVarargP();
          var offset = 0;
          // We're always unlocked.
          HEAP16[(((arg)+(offset))>>1)] = F_UNLCK;
          return 0;
        }
        case F_SETLK:
        case F_SETLKW:
          // Pretend that the locking is successful. These are process-level locks,
          // and Emscripten programs are a single process. If we supported linking a
          // filesystem between programs, we'd need to do more here.
          // See https://github.com/emscripten-core/emscripten/issues/23697
          return 0;
      }
      return -EINVAL;
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return -e.errno;
  }
  }
  
  function ___syscall_fstat64(fd, buf) {
  try {
  
      return SYSCALLS.writeStat(buf, FS.fstat(fd));
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return -e.errno;
  }
  }
  
  const DT_CHR = 2;
  const DT_DIR = 4;
  const DT_LNK = 10;
  const DT_REG = 8;
  var stringToUTF8 = (str, outPtr, maxBytesToWrite) => {
      return stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
    };
  function ___syscall_getdents64(fd, dirp, count) {
  try {
  
      var stream = SYSCALLS.getStreamFromFD(fd)
      stream.getdents ||= FS.readdir(stream.path);
  
      var struct_size = 280;
      var pos = 0;
      var off = FS.llseek(stream, 0, SEEK_CUR);
  
      var startIdx = Math.floor(off / struct_size);
      var endIdx = Math.min(stream.getdents.length, startIdx + Math.floor(count/struct_size))
      for (var idx = startIdx; idx < endIdx; idx++) {
        var id;
        var type;
        var name = stream.getdents[idx];
        if (name === '.') {
          id = stream.node.id;
          type = DT_DIR;
        }
        else if (name === '..') {
          var lookup = FS.lookupPath(stream.path, { parent: true });
          id = lookup.node.id;
          type = DT_DIR;
        }
        else {
          var child;
          try {
            child = FS.lookupNode(stream.node, name);
          } catch (e) {
            // If the entry is not a directory, file, or symlink, nodefs
            // lookupNode will raise EINVAL. Skip these and continue.
            if (e?.errno === EINVAL) {
              continue;
            }
            throw e;
          }
          id = child.id;
          type = FS.isChrdev(child.mode) ? DT_CHR : // character device.
                 FS.isDir(child.mode) ? DT_DIR :    // directory
                 FS.isLink(child.mode) ? DT_LNK :   // symbolic link.
                 DT_REG;                            // regular file.
        }
        HEAP64[((dirp + pos)>>3)] = BigInt(id);
        HEAP64[(((dirp + pos)+(8))>>3)] = BigInt((idx + 1) * struct_size);
        HEAP16[(((dirp + pos)+(16))>>1)] = 280;
        HEAP8[(dirp + pos)+(18)] = type;
        stringToUTF8(name, dirp + pos + 19, NAME_MAX + 1);
        pos += struct_size;
      }
      FS.llseek(stream, idx * struct_size, SEEK_SET);
      return pos;
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return -e.errno;
  }
  }
  
  const FIONBIO = 21537;
  const FIONREAD = 21531;
  const NCCS = 32;
  const TCFLSH = 21515;
  const TCGETA = 21509;
  const TCGETS = 21505;
  const TCSETA = 21510;
  const TCSETAF = 21512;
  const TCSETAW = 21511;
  const TCSETS = 21506;
  const TCSETSF = 21508;
  const TCSETSW = 21507;
  const TIOCGPGRP = 21519;
  const TIOCGWINSZ = 21523;
  const TIOCSPGRP = 21520;
  const TIOCSWINSZ = 21524;
  function ___syscall_ioctl(fd, op, varargs) {
  SYSCALLS.varargs = varargs;
  try {
  
      var stream = SYSCALLS.getStreamFromFD(fd);
      switch (op) {
        case TCGETA: {
          if (!stream.tty) return -ENOTTY;
          return 0;
        }
        case TCGETS: {
          if (!stream.tty) return -ENOTTY;
          if (stream.tty.ops.ioctl_tcgets) {
            var termios = stream.tty.ops.ioctl_tcgets(stream);
            var argp = syscallGetVarargP();
            HEAP32[((argp)>>2)] = termios.c_iflag || 0;
            HEAP32[(((argp)+(4))>>2)] = termios.c_oflag || 0;
            HEAP32[(((argp)+(8))>>2)] = termios.c_cflag || 0;
            HEAP32[(((argp)+(12))>>2)] = termios.c_lflag || 0;
            for (var i = 0; i < NCCS; i++) {
              HEAP8[(argp + i)+(17)] = termios.c_cc[i] || 0;
            }
            return 0;
          }
          return 0;
        }
        case TCSETA:
        case TCSETAW:
        case TCSETAF: {
          if (!stream.tty) return -ENOTTY;
          return 0; // no-op, not actually adjusting terminal settings
        }
        case TCSETS:
        case TCSETSW:
        case TCSETSF: {
          if (!stream.tty) return -ENOTTY;
          if (stream.tty.ops.ioctl_tcsets) {
            var argp = syscallGetVarargP();
            var c_iflag = HEAP32[((argp)>>2)];
            var c_oflag = HEAP32[(((argp)+(4))>>2)];
            var c_cflag = HEAP32[(((argp)+(8))>>2)];
            var c_lflag = HEAP32[(((argp)+(12))>>2)];
            var c_cc = []
            for (var i = 0; i < NCCS; i++) {
              c_cc.push(HEAP8[(argp + i)+(17)]);
            }
            return stream.tty.ops.ioctl_tcsets(stream.tty, op, { c_iflag, c_oflag, c_cflag, c_lflag, c_cc });
          }
          return 0; // no-op, not actually adjusting terminal settings
        }
        case TIOCGPGRP: {
          if (!stream.tty) return -ENOTTY;
          var argp = syscallGetVarargP();
          HEAP32[((argp)>>2)] = 0;
          return 0;
        }
        case TIOCSPGRP: {
          if (!stream.tty) return -ENOTTY;
          return -EINVAL; // not supported
        }
        case FIONBIO:
        case FIONREAD: {
          var argp = syscallGetVarargP();
          return FS.ioctl(stream, op, argp);
        }
        case TIOCGWINSZ: {
          // TODO: in theory we should write to the winsize struct that gets
          // passed in, but for now musl doesn't read anything on it
          if (!stream.tty) return -ENOTTY;
          if (stream.tty.ops.ioctl_tiocgwinsz) {
            var winsize = stream.tty.ops.ioctl_tiocgwinsz(stream.tty);
            var argp = syscallGetVarargP();
            HEAP16[((argp)>>1)] = winsize[0];
            HEAP16[(((argp)+(2))>>1)] = winsize[1];
          }
          return 0;
        }
        case TIOCSWINSZ: {
          // TODO: technically, this ioctl call should change the window size.
          // but, since emscripten doesn't have any concept of a terminal window
          // yet, we'll just silently throw it away as we do TIOCGWINSZ
          if (!stream.tty) return -ENOTTY;
          return 0;
        }
        case TCFLSH: {
          if (!stream.tty) return -ENOTTY;
          return 0;
        }
        default: return -EINVAL; // not supported
      }
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return -e.errno;
  }
  }
  
  function ___syscall_lstat64(path, buf) {
  try {
  
      path = SYSCALLS.getStr(path);
      return SYSCALLS.writeStat(buf, FS.lstat(path));
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return -e.errno;
  }
  }
  
  const AT_EMPTY_PATH = 4096;
  const AT_NO_AUTOMOUNT = 2048;
  const AT_SYMLINK_NOFOLLOW = 256;
  function ___syscall_newfstatat(dirfd, path, buf, flags) {
  try {
  
      path = SYSCALLS.getStr(path);
      var nofollow = flags & AT_SYMLINK_NOFOLLOW;
      var allowEmpty = flags & AT_EMPTY_PATH;
      flags = flags & (~(AT_SYMLINK_NOFOLLOW | AT_EMPTY_PATH | AT_NO_AUTOMOUNT));
      path = SYSCALLS.calculateAt(dirfd, path, allowEmpty);
      return SYSCALLS.writeStat(buf, nofollow ? FS.lstat(path) : FS.stat(path));
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return -e.errno;
  }
  }
  
  function ___syscall_openat(dirfd, path, flags, varargs) {
  SYSCALLS.varargs = varargs;
  try {
  
      path = SYSCALLS.getStr(path);
      path = SYSCALLS.calculateAt(dirfd, path);
      var mode = varargs ? syscallGetVarargI() : 0;
      if (flags & O_CREAT) {
        mode &= ~SYSCALLS.currentUmask;
      }
      return FS.open(path, flags, mode).fd;
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return -e.errno;
  }
  }
  
  function ___syscall_rmdir(path) {
  try {
  
      path = SYSCALLS.getStr(path);
      FS.rmdir(path);
      return 0;
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return -e.errno;
  }
  }
  
  function ___syscall_stat64(path, buf) {
  try {
  
      path = SYSCALLS.getStr(path);
      return SYSCALLS.writeStat(buf, FS.stat(path));
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return -e.errno;
  }
  }
  
  const AT_REMOVEDIR = 512;
  function ___syscall_unlinkat(dirfd, path, flags) {
  try {
  
      path = SYSCALLS.getStr(path);
      path = SYSCALLS.calculateAt(dirfd, path);
      if (!flags) {
        FS.unlink(path);
      } else if (flags === AT_REMOVEDIR) {
        FS.rmdir(path);
      } else {
        return -EINVAL;
      }
      return 0;
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return -e.errno;
  }
  }
  
  var __abort_js = () =>
      abort('');
  const EM_LOG_CONSOLE = 1;
  const EM_LOG_C_STACK = 8;
  const EM_LOG_DEBUG = 256;
  const EM_LOG_ERROR = 4;
  const EM_LOG_INFO = 512;
  const EM_LOG_JS_STACK = 16;
  const EM_LOG_WARN = 2;
  const EM_LOG_NO_PATHS = 64;
  var jsStackTrace = () => new Error().stack.toString();
  /** @param {number=} flags */
  var getCallstack = (flags) => {
      var callstack = jsStackTrace();
  
      // Process all lines:
      var lines = callstack.split('\n');
      callstack = '';
      // Extract components of form:
      // '       Object._main@http://server.com:4324:12'
      var firefoxRe = new RegExp('\\s*(.*?)@(.*?):([0-9]+):([0-9]+)');
      // Extract components of form:
      // '    at Object._main (http://server.com/file.html:4324:12)'
      var chromeRe = new RegExp('\\s*at (.*?) \\\((.*):(.*):(.*)\\\)');
  
      for (var line of lines) {
        var symbolName = '';
        var file = '';
        var lineno = 0;
        var column = 0;
  
        var parts = chromeRe.exec(line);
        if (parts?.length == 5) {
          symbolName = parts[1];
          file = parts[2];
          lineno = parts[3];
          column = parts[4];
        } else {
          parts = firefoxRe.exec(line);
          if (parts?.length >= 4) {
            symbolName = parts[1];
            file = parts[2];
            lineno = parts[3];
            // Old Firefox doesn't carry column information, but in new FF30, it
            // is present. See https://bugzil.la/762556
            column = parts[4]|0;
          } else {
            // Was not able to extract this line for demangling/sourcemapping
            // purposes. Output it as-is.
            callstack += line + '\n';
            continue;
          }
        }
  
        // Find the symbols in the callstack that corresponds to the functions that
        // report callstack information, and remove everything up to these from the
        // output.
        if (symbolName == '_emscripten_log' || symbolName == '_emscripten_get_callstack') {
          callstack = '';
          continue;
        }
  
        if ((flags & (EM_LOG_C_STACK | EM_LOG_JS_STACK))) {
          if (flags & EM_LOG_NO_PATHS) {
            file = file.substring(file.replace(/\\/g, '/').lastIndexOf('/')+1);
          }
          callstack += `    at ${symbolName} (${file}:${lineno}:${column})\n`;
        }
      }
      // Trim extra whitespace at the end of the output.
      callstack = callstack.replace(/\s+$/, '');
      return callstack;
    };
  var __emscripten_log_formatted = (flags, str) => {
      str = UTF8ToString(str);
  
      if (flags & (EM_LOG_C_STACK | EM_LOG_JS_STACK)) {
        str = str.replace(/\s+$/, ''); // Ensure the message and the callstack are joined cleanly with exactly one newline.
        str += (str.length > 0 ? '\n' : '') + getCallstack(flags);
      }
  
      if (flags & EM_LOG_CONSOLE) {
        if (flags & EM_LOG_ERROR) {
          console.error(str);
        } else if (flags & EM_LOG_WARN) {
          console.warn(str);
        } else if (flags & EM_LOG_INFO) {
          console.info(str);
        } else if (flags & EM_LOG_DEBUG) {
          console.debug(str);
        } else {
          console.log(str);
        }
      } else if (flags & (EM_LOG_ERROR | EM_LOG_WARN)) {
        err(str);
      } else {
        out(str);
      }
    };
  var __emscripten_throw_longjmp = () => {
      throw new EmscriptenSjLj;
    };
  const INT53_MAX = 9007199254740992;
  const INT53_MIN = -9007199254740992;
  var bigintToI53Checked = (num) => (num < INT53_MIN || num > INT53_MAX) ? NaN : Number(num);
  var MONTH_DAYS_LEAP_CUMULATIVE = [0,31,60,91,121,152,182,213,244,274,305,335];
  var MONTH_DAYS_REGULAR_CUMULATIVE = [0,31,59,90,120,151,181,212,243,273,304,334];
  var isLeapYear = (year) => year%4 === 0 && (year%100 !== 0 || year%400 === 0);
  var ydayFromDate = (date) => {
      var leap = isLeapYear(date.getFullYear());
      var monthDaysCumulative = (leap ? MONTH_DAYS_LEAP_CUMULATIVE : MONTH_DAYS_REGULAR_CUMULATIVE);
      var yday = monthDaysCumulative[date.getMonth()] + date.getDate() - 1; // -1 since it's days since Jan 1
  
      return yday;
    };
  function __localtime_js(time, tmPtr) {
    time = bigintToI53Checked(time);
  
  
      var date = new Date(time*1000);
      if (isNaN(date.getTime())) {
        return 1;
      }
      HEAP32[((tmPtr)>>2)] = date.getSeconds();
      HEAP32[(((tmPtr)+(4))>>2)] = date.getMinutes();
      HEAP32[(((tmPtr)+(8))>>2)] = date.getHours();
      HEAP32[(((tmPtr)+(12))>>2)] = date.getDate();
      HEAP32[(((tmPtr)+(16))>>2)] = date.getMonth();
      HEAP32[(((tmPtr)+(20))>>2)] = date.getFullYear()-1900;
      HEAP32[(((tmPtr)+(24))>>2)] = date.getDay();
  
      var yday = ydayFromDate(date)|0;
      HEAP32[(((tmPtr)+(28))>>2)] = yday;
      HEAP32[(((tmPtr)+(36))>>2)] = -(date.getTimezoneOffset() * 60);
  
      // Attention: DST is in December in South, and some regions don't have DST at all.
      var start = new Date(date.getFullYear(), 0, 1);
      var summerOffset = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
      var winterOffset = start.getTimezoneOffset();
      var dst = (summerOffset != winterOffset && date.getTimezoneOffset() == Math.min(winterOffset, summerOffset))|0;
      HEAP32[(((tmPtr)+(32))>>2)] = dst;
      return 0;
    ;
  }
  const TZNAME_MAX = 16;
  var __tzset_js = (timezone, daylight, std_name, dst_name) => {
      // TODO: Use (malleable) environment variables instead of system settings.
      var currentYear = new Date().getFullYear();
      var winter = new Date(currentYear, 0, 1);
      var summer = new Date(currentYear, 6, 1);
      var winterOffset = winter.getTimezoneOffset();
      var summerOffset = summer.getTimezoneOffset();
  
      // Local standard timezone offset. Local standard time is not adjusted for
      // daylight savings.  This code uses the fact that getTimezoneOffset returns
      // a greater value during Standard Time versus Daylight Saving Time (DST).
      // Thus it determines the expected output during Standard Time, and it
      // compares whether the output of the given date the same (Standard) or less
      // (DST).
      var stdTimezoneOffset = Math.max(winterOffset, summerOffset);
  
      // timezone is specified as seconds west of UTC ("The external variable
      // `timezone` shall be set to the difference, in seconds, between
      // Coordinated Universal Time (UTC) and local standard time."), the same
      // as returned by stdTimezoneOffset.
      // See http://pubs.opengroup.org/onlinepubs/009695399/functions/tzset.html
      HEAPU32[((timezone)>>2)] = stdTimezoneOffset * 60;
  
      HEAP32[((daylight)>>2)] = Number(winterOffset != summerOffset);
  
      var extractZone = (timezoneOffset) => {
        // Why inverse sign?
        // Read here https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset
        var sign = timezoneOffset >= 0 ? '-' : '+';
  
        var absOffset = Math.abs(timezoneOffset)
        var hours = String(Math.floor(absOffset / 60)).padStart(2, '0');
        var minutes = String(absOffset % 60).padStart(2, '0');
  
        return `UTC${sign}${hours}${minutes}`;
      }
  
      var winterName = extractZone(winterOffset);
      var summerName = extractZone(summerOffset);
      if (summerOffset < winterOffset) {
        // Northern hemisphere
        stringToUTF8(winterName, std_name, TZNAME_MAX + 1);
        stringToUTF8(summerName, dst_name, TZNAME_MAX + 1);
      } else {
        stringToUTF8(winterName, dst_name, TZNAME_MAX + 1);
        stringToUTF8(summerName, std_name, TZNAME_MAX + 1);
      }
    };
  /** @type {!Float64Array} */
  var HEAPF64;
  var readEmAsmArgsArray = [];
  var readEmAsmArgs = (sigPtr, buf) => {
      readEmAsmArgsArray.length = 0;
      var ch;
      // Most arguments are i32s, so shift the buffer pointer so it is a plain
      // index into HEAP32.
      while (ch = HEAPU8[sigPtr++]) {
        // Floats are always passed as doubles, so all types except for 'i'
        // are 8 bytes and require alignment.
        var wide = (ch != 105);
        wide &= (ch != 112);
        buf += wide && (buf % 8) ? 4 : 0;
        readEmAsmArgsArray.push(
          // Special case for pointers under wasm64 or CAN_ADDRESS_2GB mode.
          ch == 112 ? HEAPU32[((buf)>>2)] :
          ch == 106 ? HEAP64[((buf)>>3)] :
          ch == 105 ?
            HEAP32[((buf)>>2)] :
            HEAPF64[((buf)>>3)]
        );
        buf += wide ? 8 : 4;
      }
      return readEmAsmArgsArray;
    };
  var runEmAsmFunction = (code, sigPtr, argbuf) => {
      var args = readEmAsmArgs(sigPtr, argbuf);
      return ASM_CONSTS[code](...args);
    };
  var _emscripten_asm_const_int = (code, sigPtr, argbuf) => {
      return runEmAsmFunction(code, sigPtr, argbuf);
    };
  var _emscripten_date_now = () => Date.now();
  var _emscripten_get_now = () => performance.now();
  var alignMemory = (size, alignment) => {
      return Math.ceil(size / alignment) * alignment;
    };
  var getHeapMax = () =>
      // Stay one Wasm page short of 4GB: while e.g. Chrome is able to allocate
      // full 4GB Wasm memories, the size will wrap back to 0 bytes in Wasm side
      // for any code that deals with heap sizes, which would require special
      // casing all heap size related code to treat 0 specially.
      2147483648;
  var growMemory = (size) => {
      var oldHeapSize = wasmMemory.buffer.byteLength;
      var pages = ((size - oldHeapSize + 65535) / 65536) | 0;
      try {
        // round size grow request up to wasm page size (fixed 64KB per spec)
        wasmMemory.grow(pages); // .grow() takes a delta compared to the previous size
        updateMemoryViews();
        return 1 /*success*/;
      } catch(e) {
      }
      // implicit 0 return to save code size (caller will cast 'undefined' into 0
      // anyhow)
    };
  var _emscripten_resize_heap = (requestedSize) => {
      var oldSize = HEAPU8.length;
      // With CAN_ADDRESS_2GB or MEMORY64, pointers are already unsigned.
      requestedSize >>>= 0;
      // With multithreaded builds, races can happen (another thread might increase the size
      // in between), so return a failure, and let the caller retry.
  
      // Memory resize rules:
      // 1.  Always increase heap size to at least the requested size, rounded up
      //     to next page multiple.
      // 2a. If MEMORY_GROWTH_LINEAR_STEP == -1, excessively resize the heap
      //     geometrically: increase the heap size according to
      //     MEMORY_GROWTH_GEOMETRIC_STEP factor (default +20%), At most
      //     overreserve by MEMORY_GROWTH_GEOMETRIC_CAP bytes (default 96MB).
      // 2b. If MEMORY_GROWTH_LINEAR_STEP != -1, excessively resize the heap
      //     linearly: increase the heap size by at least
      //     MEMORY_GROWTH_LINEAR_STEP bytes.
      // 3.  Max size for the heap is capped at 2048MB-WASM_PAGE_SIZE, or by
      //     MAXIMUM_MEMORY, or by ASAN limit, depending on which is smallest
      // 4.  If we were unable to allocate as much memory, it may be due to
      //     over-eager decision to excessively reserve due to (3) above.
      //     Hence if an allocation fails, cut down on the amount of excess
      //     growth, in an attempt to succeed to perform a smaller allocation.
  
      // A limit is set for how much we can grow. We should not exceed that
      // (the wasm binary specifies it, so if we tried, we'd fail anyhow).
      var maxHeapSize = getHeapMax();
      if (requestedSize > maxHeapSize) {
        return false;
      }
  
      // Loop through potential heap size increases. If we attempt a too eager
      // reservation that fails, cut down on the attempted size and reserve a
      // smaller bump instead. (max 3 times, chosen somewhat arbitrarily)
      for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
        var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown); // ensure geometric growth
        // but limit overreserving (default to capping at +96MB overgrowth at most)
        overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296 );
  
        var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
  
        var replacement = growMemory(newSize);
        if (replacement) {
  
          return true;
        }
      }
      return false;
    };
  /** @type {!Float32Array} */
  var HEAPF32;
  /** @type {!Uint16Array} */
  var HEAPU16;
  /** not-@type {!BigUint64Array} */
  var HEAPU64;
  var _emscripten_run_script = (ptr) => {
      eval(UTF8ToString(ptr));
    };
  var wasmTableMirror = [];
  var getWasmTableEntry = (funcPtr) => {
      var func = wasmTableMirror[funcPtr];
      if (!func) {
        /** @suppress {checkTypes} */
        wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
      }
      return func;
    };
  const EM_TIMING_RAF = 1;
  const EM_TIMING_SETTIMEOUT = 0;
  var handleException = (e) => {
      // Certain exception types we do not treat as errors since they are used for
      // internal control flow.
      // 1. ExitStatus, which is thrown by exit()
      // 2. "unwind", which is thrown by emscripten_unwind_to_js_event_loop() and others
      //    that wish to return to JS event loop.
      if (e instanceof ExitStatus || e == 'unwind') {
        return EXITSTATUS;
      }
      quit_(1, e);
    };
  var runtimeKeepaliveCounter = 0;
  var keepRuntimeAlive = () => noExitRuntime || runtimeKeepaliveCounter > 0;
  var _proc_exit = (code) => {
      EXITSTATUS = code;
      if (!keepRuntimeAlive()) {
        Module['onExit']?.(code);
        ABORT = true;
      }
      quit_(code, new ExitStatus(code));
    };
  /** @param {boolean|number=} implicit */
  var exitJS = (status, implicit) => {
      EXITSTATUS = status;
  
      _proc_exit(status);
    };
  var maybeExit = () => {
      if (!keepRuntimeAlive()) {
        try {
          _exit(EXITSTATUS);
        } catch (e) {
          handleException(e);
        }
      }
    };
  var callUserCallback = (func, ...args) => {
      if (ABORT) {
        return;
      }
      try {
        return func(...args);
      } catch (e) {
        handleException(e);
      } finally {
        maybeExit();
      }
    };
  var _emscripten_set_main_loop_timing = (mode, value) => {
      MainLoop.timingMode = mode;
      MainLoop.timingValue = value;
  
      if (!MainLoop.func) {
        return 1; // Return non-zero on failure, can't set timing mode when there is no main loop.
      }
  
      if (mode == EM_TIMING_SETTIMEOUT) {
        MainLoop.scheduler = function MainLoop_scheduler_setTimeout() {
          var timeUntilNextTick = Math.max(0, MainLoop.tickStartTime + value - _emscripten_get_now())|0;
          setTimeout(MainLoop.runner, timeUntilNextTick); // doing this each time means that on exception, we stop
        };
      } else if (mode == EM_TIMING_RAF) {
        MainLoop.scheduler = function MainLoop_scheduler_rAF() {
          MainLoop.requestAnimationFrame(MainLoop.runner);
        };
      } else {
        if (!MainLoop.setImmediate) {
          if (globalThis.scheduler) {
            // Some modern browsers implement scheduler.postTask, but not all.
            MainLoop.setImmediate = scheduler.postTask.bind(scheduler);
          } else if (globalThis.setImmediate) {
            MainLoop.setImmediate = setImmediate;
          } else {
            // Emulate setImmediate. (note: not a complete polyfill, we don't emulate clearImmediate() to keep code size to minimum, since not needed)
            var setImmediates = [];
            var emscriptenMainLoopMessageId = 'setimmediate';
            /** @param {Event} event */
            var MainLoop_setImmediate_messageHandler = (event) => {
              if (event.data === emscriptenMainLoopMessageId) {
                event.stopPropagation();
                setImmediates.shift()();
              }
            };
            addEventListener('message', MainLoop_setImmediate_messageHandler, true);
            MainLoop.setImmediate = /** @type{function(function(): ?, ...?): number} */((func) => {
              setImmediates.push(func);
              if (ENVIRONMENT_IS_WORKER) {
                // The postMessge API in a Worker, sends message to the main
                // thread and does not support the `targetOrigin` (*) argument.
                postMessage(emscriptenMainLoopMessageId);
              } else {
                postMessage(emscriptenMainLoopMessageId, '*');
              }
            });
          }
        }
        MainLoop.scheduler = function MainLoop_scheduler_setImmediate() {
          MainLoop.setImmediate(MainLoop.runner);
        };
      }
      return 0;
    };
  var MainLoop = {
  func:null,
  scheduler:null,
  currentlyRunningMainloop:0,
  arg:0,
  timingMode:0,
  timingValue:0,
  currentFrameNumber:0,
  queue:[],
  preMainLoop:[],
  postMainLoop:[],
  pause() {
        if (MainLoop.scheduler) {
          MainLoop.scheduler = null;
          // Incrementing this signals the previous main loop that it's now become old, and it must return.
          MainLoop.currentlyRunningMainloop++;
          
        }
      },
  resume() {
        MainLoop.currentlyRunningMainloop++;
        const {timingMode, timingValue, func, arg} = MainLoop;
        MainLoop.func = null;
        // do not set timing and call scheduler, we will do it on the next lines
        setMainLoop(func, 0, false, arg, true);
        _emscripten_set_main_loop_timing(timingMode, timingValue);
        MainLoop.scheduler();
      },
  updateStatus() {
        if (Module['setStatus']) {
          var message = Module['statusMessage'] || 'Please wait...';
          var remaining = MainLoop.remainingBlockers ?? 0;
          var expected = MainLoop.expectedBlockers ?? 0;
          if (remaining) {
            if (remaining < expected) {
              Module['setStatus'](`${message} (${expected - remaining}/${expected})`);
            } else {
              Module['setStatus'](message);
            }
          } else {
            Module['setStatus']('');
          }
        }
      },
  init() {
      },
  runIter(func) {
        if (ABORT) return;
        for (var pre of MainLoop.preMainLoop) {
          if (pre() === false) {
            return; // |return false| skips a frame
          }
        }
        callUserCallback(func);
        for (var post of MainLoop.postMainLoop) {
          post();
        }
      },
  nextRAF:0,
  fakeRequestAnimationFrame(func) {
        // try to keep 60fps between calls to here
        var now = Date.now();
        if (!MainLoop.nextRAF) {
          MainLoop.nextRAF = now + 1000/60;
        } else {
          while (now + 2 >= MainLoop.nextRAF) { // fudge a little, to avoid timer jitter causing us to do lots of delay:0
            MainLoop.nextRAF += 1000/60;
          }
        }
        var delay = Math.max(MainLoop.nextRAF - now, 0);
        setTimeout(func, delay);
      },
  requestAnimationFrame(func) {
        if (globalThis.requestAnimationFrame) {
          requestAnimationFrame(func);
        } else {
          MainLoop.fakeRequestAnimationFrame(func);
        }
      },
  };
  
    /**
   * @param {number=} arg
   * @param {boolean=} noSetTiming
   */
  var setMainLoop = (iterFunc, fps, simulateInfiniteLoop, arg, noSetTiming) => {
      MainLoop.func = iterFunc;
      MainLoop.arg = arg;
  
      var thisMainLoopId = MainLoop.currentlyRunningMainloop;
      function checkIsRunning() {
        if (thisMainLoopId < MainLoop.currentlyRunningMainloop) {
          maybeExit();
          return false;
        }
        return true;
      }
  
      // We create the loop runner here but it is not actually running until
      // _emscripten_set_main_loop_timing is called (which might happen at a
      // later time).
      MainLoop.runner = function MainLoop_runner() {
        if (ABORT) return;
        if (MainLoop.queue.length > 0) {
          var start = Date.now();
          var blocker = MainLoop.queue.shift();
          blocker.func(blocker.arg);
          if (MainLoop.remainingBlockers) {
            var remaining = MainLoop.remainingBlockers;
            var next = remaining%1 == 0 ? remaining-1 : Math.floor(remaining);
            if (blocker.counted) {
              MainLoop.remainingBlockers = next;
            } else {
              // not counted, but move the progress along a tiny bit
              next = next + 0.5; // do not steal all the next one's progress
              MainLoop.remainingBlockers = (8*remaining + next)/9;
            }
          }
          MainLoop.updateStatus();
  
          // catches pause/resume main loop from blocker execution
          if (!checkIsRunning()) return;
  
          setTimeout(MainLoop.runner, 0);
          return;
        }
  
        // catch pauses from non-main loop sources
        if (!checkIsRunning()) return;
  
        // Implement very basic swap interval control
        MainLoop.currentFrameNumber = MainLoop.currentFrameNumber + 1 | 0;
        if (MainLoop.timingMode == EM_TIMING_RAF && MainLoop.timingValue > 1 && MainLoop.currentFrameNumber % MainLoop.timingValue != 0) {
          // Not the scheduled time to render this frame - skip.
          MainLoop.scheduler();
          return;
        } else if (MainLoop.timingMode == EM_TIMING_SETTIMEOUT) {
          MainLoop.tickStartTime = _emscripten_get_now();
        }
  
        MainLoop.runIter(iterFunc);
  
        // catch pauses from the main loop itself
        if (!checkIsRunning()) return;
  
        MainLoop.scheduler();
      }
  
      if (!noSetTiming) {
        if (fps > 0) {
          _emscripten_set_main_loop_timing(EM_TIMING_SETTIMEOUT, 1000.0 / fps);
        } else {
          // Do rAF by rendering each frame (no decimating)
          _emscripten_set_main_loop_timing(EM_TIMING_RAF, 1);
        }
  
        MainLoop.scheduler();
      }
  
      if (simulateInfiniteLoop) {
        throw 'unwind';
      }
    };
  var _emscripten_set_main_loop_arg = (func, arg, fps, simulateInfiniteLoop) => {
      var iterFunc = () => getWasmTableEntry(func)(arg);
      setMainLoop(iterFunc, fps, simulateInfiniteLoop, arg);
    };
  var ENV = {
  };
  var getExecutableName = () => thisProgram;
  var getEnvStrings = () => {
      if (!getEnvStrings.strings) {
        // Default values.
        var lang = (globalThis.navigator?.language ?? 'C').replace('-', '_') + '.UTF-8';
        var env = {
          'USER': 'web_user',
          'LOGNAME': 'web_user',
          'PATH': '/',
          'PWD': '/',
          'HOME': '/home/web_user',
          'LANG': lang,
          '_': getExecutableName()
        };
        // Apply the user-provided values, if any.
        for (var x in ENV) {
          // x is a key in ENV; if ENV[x] is undefined, that means it was
          // explicitly set to be so. We allow user code to do that to
          // force variables with default values to remain unset.
          if (ENV[x] === undefined) delete env[x];
          else env[x] = ENV[x];
        }
        var strings = [];
        for (var x in env) {
          strings.push(`${x}=${env[x]}`);
        }
        getEnvStrings.strings = strings;
      }
      return getEnvStrings.strings;
    };
  var _environ_get = (__environ, environ_buf) => {
      var bufSize = 0;
      var envp = 0;
      for (var string of getEnvStrings()) {
        var ptr = environ_buf + bufSize;
        HEAPU32[(((__environ)+(envp))>>2)] = ptr;
        bufSize += stringToUTF8(string, ptr, Infinity) + 1;
        envp += 4;
      }
      return 0;
    };
  var _environ_sizes_get = (penviron_count, penviron_buf_size) => {
      var strings = getEnvStrings();
      HEAPU32[((penviron_count)>>2)] = strings.length;
      var bufSize = 0;
      for (var string of strings) {
        bufSize += lengthBytesUTF8(string) + 1;
      }
      HEAPU32[((penviron_buf_size)>>2)] = bufSize;
      return 0;
    };

  function _fd_close(fd) {
  try {
  
      var stream = SYSCALLS.getStreamFromFD(fd);
      FS.close(stream);
      return 0;
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return e.errno;
  }
  }
  
  const EWOULDBLOCK = 6;
  /** @param {number=} offset */
  var doReadv = (stream, iov, iovcnt, offset) => {
      var ret = 0;
      for (var i = 0; i < iovcnt; i++) {
        var ptr = HEAPU32[((iov)>>2)];
        var len = HEAPU32[(((iov)+(4))>>2)];
        iov += 8;
        try {
          var curr = FS.read(stream, HEAP8, ptr, len, offset);
        } catch (e) {
          // On a non-blocking stream a subsequent read may would-block after we
          // already gathered data. POSIX readv is a single gather-read: return
          // what we have rather than failing the whole call.
          if (ret > 0 && e instanceof FS.ErrnoError &&
              (e.errno == EAGAIN || e.errno == EWOULDBLOCK)) {
            break;
          }
          throw e;
        }
        if (curr < 0) return -1;
        ret += curr;
        if (curr < len) break; // nothing more to read
        if (typeof offset !== 'undefined') {
          offset += curr;
        }
      }
      return ret;
    };
  function _fd_read(fd, iov, iovcnt, pnum) {
  try {
  
      var stream = SYSCALLS.getStreamFromFD(fd);
      var num = doReadv(stream, iov, iovcnt);
      HEAPU32[((pnum)>>2)] = num;
      return 0;
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return e.errno;
  }
  }
  
  function _fd_seek(fd, offset, whence, newOffset) {
    offset = bigintToI53Checked(offset);
  
  
  try {
  
      if (isNaN(offset)) return EFBIG;
      var stream = SYSCALLS.getStreamFromFD(fd);
      FS.llseek(stream, offset, whence);
      HEAP64[((newOffset)>>3)] = BigInt(stream.position);
      if (stream.getdents && !offset && whence === SEEK_SET) stream.getdents = null; // reset readdir state
      return 0;
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return e.errno;
  }
  ;
  }
  /** @param {number=} offset */
  var doWritev = (stream, iov, iovcnt, offset) => {
      // Gather all iovecs into one contiguous buffer and issue a single
      // FS.write, matching POSIX writev's single gather-write semantics (as
      // __syscall_sendmsg already does). Per-iovec writes fragment a stream
      // socket send into multiple segments, breaking stream byte semantics.
      if (iovcnt == 1) {
        // Single iovec: write directly from HEAP8, no gather buffer needed.
        return FS.write(stream, HEAP8, HEAPU32[((iov)>>2)], HEAPU32[(((iov)+(4))>>2)], offset);
      }
      var total = 0;
      for (var i = 0, p = iov; i < iovcnt; i++, p += 8) {
        total += HEAPU32[(((p)+(4))>>2)];
      }
      var view = new Uint8Array(total);
      var voff = 0;
      for (var i = 0; i < iovcnt; i++, iov += 8) {
        var ptr = HEAPU32[((iov)>>2)];
        var len = HEAPU32[(((iov)+(4))>>2)];
        view.set(HEAPU8.subarray(ptr, ptr + len), voff);
        voff += len;
      }
      return FS.write(stream, view, 0, total, offset);
    };
  function _fd_write(fd, iov, iovcnt, pnum) {
  try {
  
      var stream = SYSCALLS.getStreamFromFD(fd);
      var num = doWritev(stream, iov, iovcnt);
      HEAPU32[((pnum)>>2)] = num;
      return 0;
    } catch (e) {
    if (typeof FS === 'undefined' || !(e.name === 'ErrnoError')) throw e;
    return e.errno;
  }
  }
  
  var _llvm_eh_typeid_for = (type) => type;




  var getCFunc = (ident) => {
      var func = Module['_' + ident]; // closure exported function
      return func;
    };
  var stackAlloc = (sz) => __emscripten_stack_alloc(sz);
  var stringToUTF8OnStack = (str) => {
      var size = lengthBytesUTF8(str) + 1;
      var ret = stackAlloc(size);
      stringToUTF8(str, ret, size);
      return ret;
    };
  var writeArrayToMemory = (array, buffer) => {
      HEAP8.set(array, buffer);
    };
  
    /**
   * @param {string|null=} returnType
   * @param {Array=} argTypes
   * @param {Array=} args
   * @param {Object=} opts
   */
  var ccall = (ident, returnType, argTypes, args, opts) => {
      // For fast lookup of conversion functions
      var toC = {
        'string': (str) => {
          var ret = 0;
          if (str !== null && str !== undefined && str !== 0) { // null string
            ret = stringToUTF8OnStack(str);
          }
          return ret;
        },
        'array': (arr) => {
          var ret = stackAlloc(arr.length);
          writeArrayToMemory(arr, ret);
          return ret;
        }
      };
  
      function convertReturnValue(ret) {
        if (returnType === 'string') {
          return UTF8ToString(ret);
        }
        if (returnType === 'boolean') return Boolean(ret);
        return ret;
      }
  
      var func = getCFunc(ident);
      var cArgs = [];
      var stack = 0;
      if (args) {
        for (var i = 0; i < args.length; i++) {
          var converter = toC[argTypes[i]];
          if (converter) {
            if (!stack) stack = stackSave();
            cArgs[i] = converter(args[i]);
          } else {
            cArgs[i] = args[i];
          }
        }
      }
      var ret = func(...cArgs);
      function onDone(ret) {
        if (stack) stackRestore(stack);
        return convertReturnValue(ret);
      }
  
      ret = onDone(ret);
      return ret;
    };
  
    /**
   * @param {string=} returnType
   * @param {Array=} argTypes
   * @param {Object=} opts
   */
  var cwrap = (ident, returnType, argTypes, opts) => {
      // When the function takes numbers and returns a number, we can just return
      // the original function
      var numericArgs = !argTypes || argTypes.every((type) => type === 'number' || type === 'boolean');
      var numericRet = returnType !== 'string';
      if (numericRet && numericArgs && !opts) {
        return getCFunc(ident);
      }
      return (...args) => ccall(ident, returnType, argTypes, args, opts);
    };

  var FS_createPath = (...args) => FS.createPath(...args);


  var FS_unlink = (...args) => FS.unlink(...args);
  var FS_createLazyFile = (...args) => FS.createLazyFile(...args);
  var FS_createDevice = (...args) => FS.createDevice(...args);


  var syscallGetVarargP = syscallGetVarargI;
  var _exit = exitJS;
  
  FS.createPreloadedFile = FS_createPreloadedFile;
  FS.preloadFile = FS_preloadFile;
  FS.staticInit();
  ;
  
      Module['requestAnimationFrame'] = MainLoop.requestAnimationFrame;
      Module['pauseMainLoop'] = MainLoop.pause;
      Module['resumeMainLoop'] = MainLoop.resume;
      MainLoop.init();;
// End JS library code

// include: postlibrary.js
// This file is included after the automatically-generated JS library code
// but before the wasm module is created.

{

  // Begin ATMODULES hooks
  if (Module['noExitRuntime']) noExitRuntime = Module['noExitRuntime'];

if (Module['print']) out = Module['print'];
if (Module['printErr']) err = Module['printErr'];
  // End ATMODULES hooks

  if (Module['arguments']) programArgs = Module['arguments'];
  if (Module['thisProgram']) thisProgram = Module['thisProgram'];

  var preInit = Module['preInit'];
  if (preInit) {
    if (typeof preInit === 'function') Module['preInit'] = preInit = [preInit];
    // Written as a loop so that preInit functions that themselves add more
    // preInit functions.  Is this actually needed?
    while (preInit.length > 0) {
      preInit.shift()();
    }
  }
}

// Begin runtime exports
  Module['addRunDependency'] = addRunDependency;
  Module['removeRunDependency'] = removeRunDependency;
  Module['ccall'] = ccall;
  Module['cwrap'] = cwrap;
  Module['FS_preloadFile'] = FS_preloadFile;
  Module['FS_unlink'] = FS_unlink;
  Module['FS_createPath'] = FS_createPath;
  Module['FS_createDevice'] = FS_createDevice;
  Module['FS_createDataFile'] = FS_createDataFile;
  Module['FS_createLazyFile'] = FS_createLazyFile;
  // End runtime exports
  // Begin JS library exports
  // End JS library exports

// end include: postlibrary.js

var ASM_CONSTS = {
  173699: ($0) => { if (typeof Module !== 'undefined') Module.pvzFrameCount = $0; },  
 173765: ($0, $1, $2) => { if (Module.pvzPresent) Module.pvzPresent($0, $1, $2); },  
 173823: ($0, $1) => { if (Module.pvzSfxPitch) Module.pvzSfxPitch($0, $1); },  
 173879: ($0, $1) => { if (Module.pvzSfxVolume) Module.pvzSfxVolume($0, $1); },  
 173937: ($0, $1) => { if (Module.pvzSfxPan) Module.pvzSfxPan($0, $1); },  
 173989: ($0, $1, $2, $3, $4) => { if (!Module.pvzSfxPlay) return 0; return Module.pvzSfxPlay($0, $1, $2 ? 1 : 0, $3, $4); },  
 174081: ($0) => { if (Module.pvzSfxStop) Module.pvzSfxStop($0); },  
 174131: ($0) => { if (!Module.pvzSfxPlaying) return 0; return Module.pvzSfxPlaying($0); },  
 174205: () => { if (Module.pvzSfxInit) Module.pvzSfxInit(); },  
 174253: ($0, $1, $2) => { if (Module.pvzSfxLoad) Module.pvzSfxLoad($0, $1, $2); },  
 174311: ($0) => { if (Module.pvzSfxUnload) Module.pvzSfxUnload($0); },  
 174365: ($0) => { if (Module.pvzSfxMaster) Module.pvzSfxMaster($0); },  
 174419: () => { if (Module.pvzSfxStopAll) Module.pvzSfxStopAll(); }
};
function WebAudioLoad(theId,thePtr,theSize,theLoop) { return (Module.pvzAudioLoad ? Module.pvzAudioLoad(theId, thePtr, theSize, theLoop) : 0); }
function WebAudioFree(theId) { if (Module.pvzAudioFree) Module.pvzAudioFree(theId); }
function WebAudioPlay(theId,theRestart) { return (Module.pvzAudioPlay ? Module.pvzAudioPlay(theId, theRestart) : 0); }
function WebAudioStop(theId) { return (Module.pvzAudioStop ? Module.pvzAudioStop(theId) : 0); }
function WebAudioPause(theId) { return (Module.pvzAudioPause ? Module.pvzAudioPause(theId) : 0); }
function WebAudioResume(theId) { return (Module.pvzAudioResume ? Module.pvzAudioResume(theId) : 0); }
function WebAudioSet(theId,theVolume,thePan) { if (Module.pvzAudioSet) Module.pvzAudioSet(theId, theVolume, thePan); }
function WebAudioSetPosition(theId,theFraction) { if (Module.pvzAudioSetPosition) Module.pvzAudioSetPosition(theId, theFraction); }
function WebAudioState(theId) { return (Module.pvzAudioState ? Module.pvzAudioState(theId) : 0); }
function WebAudioMaster(theVolume) { if (Module.pvzAudioMaster) Module.pvzAudioMaster(theVolume); }

// Imports from the Wasm binary.
var _malloc,
  _free,
  ___cxa_get_exception_ptr,
  _main,
  _WebPump,
  _WebScreenSum,
  _WebJSInput,
  ___cxa_decrement_exception_refcount,
  ___cxa_increment_exception_refcount,
  ___cxa_can_catch,
  _setThrew,
  __emscripten_tempret_set,
  __emscripten_stack_restore,
  __emscripten_stack_alloc,
  _emscripten_stack_get_current,
  memory,
  __indirect_function_table,
  wasmMemory,
  wasmTable;


function assignWasmExports(wasmExports) {
  _malloc = Module['_malloc'] = wasmExports['malloc'];
  _free = Module['_free'] = wasmExports['free'];
  ___cxa_get_exception_ptr = wasmExports['__cxa_get_exception_ptr'];
  _main = Module['_main'] = wasmExports['main'];
  _WebPump = Module['_WebPump'] = wasmExports['WebPump'];
  _WebScreenSum = Module['_WebScreenSum'] = wasmExports['WebScreenSum'];
  _WebJSInput = Module['_WebJSInput'] = wasmExports['WebJSInput'];
  ___cxa_decrement_exception_refcount = wasmExports['__cxa_decrement_exception_refcount'];
  ___cxa_increment_exception_refcount = wasmExports['__cxa_increment_exception_refcount'];
  ___cxa_can_catch = wasmExports['__cxa_can_catch'];
  _setThrew = wasmExports['setThrew'];
  __emscripten_tempret_set = wasmExports['_emscripten_tempret_set'];
  __emscripten_stack_restore = wasmExports['_emscripten_stack_restore'];
  __emscripten_stack_alloc = wasmExports['_emscripten_stack_alloc'];
  _emscripten_stack_get_current = wasmExports['emscripten_stack_get_current'];
  memory = wasmMemory = wasmExports['memory'];
  __indirect_function_table = wasmTable = wasmExports['__indirect_function_table'];
}

var wasmImports = {
  /** @export */
  WebAudioFree,
  /** @export */
  WebAudioLoad,
  /** @export */
  WebAudioMaster,
  /** @export */
  WebAudioPause,
  /** @export */
  WebAudioPlay,
  /** @export */
  WebAudioResume,
  /** @export */
  WebAudioSet,
  /** @export */
  WebAudioState,
  /** @export */
  WebAudioStop,
  /** @export */
  __assert_fail: ___assert_fail,
  /** @export */
  __cxa_begin_catch: ___cxa_begin_catch,
  /** @export */
  __cxa_end_catch: ___cxa_end_catch,
  /** @export */
  __cxa_find_matching_catch_2: ___cxa_find_matching_catch_2,
  /** @export */
  __cxa_find_matching_catch_3: ___cxa_find_matching_catch_3,
  /** @export */
  __cxa_rethrow: ___cxa_rethrow,
  /** @export */
  __cxa_throw: ___cxa_throw,
  /** @export */
  __cxa_uncaught_exceptions: ___cxa_uncaught_exceptions,
  /** @export */
  __resumeException: ___resumeException,
  /** @export */
  __syscall_fcntl64: ___syscall_fcntl64,
  /** @export */
  __syscall_fstat64: ___syscall_fstat64,
  /** @export */
  __syscall_getdents64: ___syscall_getdents64,
  /** @export */
  __syscall_ioctl: ___syscall_ioctl,
  /** @export */
  __syscall_lstat64: ___syscall_lstat64,
  /** @export */
  __syscall_newfstatat: ___syscall_newfstatat,
  /** @export */
  __syscall_openat: ___syscall_openat,
  /** @export */
  __syscall_rmdir: ___syscall_rmdir,
  /** @export */
  __syscall_stat64: ___syscall_stat64,
  /** @export */
  __syscall_unlinkat: ___syscall_unlinkat,
  /** @export */
  _abort_js: __abort_js,
  /** @export */
  _emscripten_log_formatted: __emscripten_log_formatted,
  /** @export */
  _emscripten_throw_longjmp: __emscripten_throw_longjmp,
  /** @export */
  _localtime_js: __localtime_js,
  /** @export */
  _tzset_js: __tzset_js,
  /** @export */
  emscripten_asm_const_int: _emscripten_asm_const_int,
  /** @export */
  emscripten_date_now: _emscripten_date_now,
  /** @export */
  emscripten_get_now: _emscripten_get_now,
  /** @export */
  emscripten_resize_heap: _emscripten_resize_heap,
  /** @export */
  emscripten_run_script: _emscripten_run_script,
  /** @export */
  emscripten_set_main_loop_arg: _emscripten_set_main_loop_arg,
  /** @export */
  environ_get: _environ_get,
  /** @export */
  environ_sizes_get: _environ_sizes_get,
  /** @export */
  exit: _exit,
  /** @export */
  fd_close: _fd_close,
  /** @export */
  fd_read: _fd_read,
  /** @export */
  fd_seek: _fd_seek,
  /** @export */
  fd_write: _fd_write,
  /** @export */
  invoke_d,
  /** @export */
  invoke_di,
  /** @export */
  invoke_dii,
  /** @export */
  invoke_diii,
  /** @export */
  invoke_fff,
  /** @export */
  invoke_ffffffi,
  /** @export */
  invoke_fif,
  /** @export */
  invoke_fiii,
  /** @export */
  invoke_fiiiii,
  /** @export */
  invoke_i,
  /** @export */
  invoke_ii,
  /** @export */
  invoke_iiffii,
  /** @export */
  invoke_iii,
  /** @export */
  invoke_iiiff,
  /** @export */
  invoke_iiii,
  /** @export */
  invoke_iiiii,
  /** @export */
  invoke_iiiiii,
  /** @export */
  invoke_iiiiiifi,
  /** @export */
  invoke_iiiiiii,
  /** @export */
  invoke_iiiiiiii,
  /** @export */
  invoke_iiiiiiiii,
  /** @export */
  invoke_iiiiiiiiii,
  /** @export */
  invoke_iiiiiiiiiiii,
  /** @export */
  invoke_iiiiiiiiiiiii,
  /** @export */
  invoke_ji,
  /** @export */
  invoke_v,
  /** @export */
  invoke_vi,
  /** @export */
  invoke_vid,
  /** @export */
  invoke_vif,
  /** @export */
  invoke_viff,
  /** @export */
  invoke_vifff,
  /** @export */
  invoke_viffff,
  /** @export */
  invoke_vifffff,
  /** @export */
  invoke_viffi,
  /** @export */
  invoke_viffiifff,
  /** @export */
  invoke_viffiifiii,
  /** @export */
  invoke_vii,
  /** @export */
  invoke_viid,
  /** @export */
  invoke_viif,
  /** @export */
  invoke_viiff,
  /** @export */
  invoke_viiffff,
  /** @export */
  invoke_viiffi,
  /** @export */
  invoke_viiffii,
  /** @export */
  invoke_viiffiiff,
  /** @export */
  invoke_viiffiii,
  /** @export */
  invoke_viifiii,
  /** @export */
  invoke_viii,
  /** @export */
  invoke_viiiffiiiii,
  /** @export */
  invoke_viiii,
  /** @export */
  invoke_viiiif,
  /** @export */
  invoke_viiiiff,
  /** @export */
  invoke_viiiii,
  /** @export */
  invoke_viiiiii,
  /** @export */
  invoke_viiiiiii,
  /** @export */
  invoke_viiiiiiiiii,
  /** @export */
  invoke_viiiiiiiiiiiiiii,
  /** @export */
  llvm_eh_typeid_for: _llvm_eh_typeid_for
};

function invoke_iii(index,a1,a2) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_ii(index,a1) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiiii(index,a1,a2,a3,a4) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viii(index,a1,a2,a3) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_vii(index,a1,a2) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_vi(index,a1) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiii(index,a1,a2,a3,a4) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiii(index,a1,a2,a3) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_v(index) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)();
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_ji(index,a1) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
    return 0n;
  }
}

function invoke_iiiiiiii(index,a1,a2,a3,a4,a5,a6,a7) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiiii(index,a1,a2,a3,a4,a5) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_di(index,a1) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_i(index) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)();
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiiiii(index,a1,a2,a3,a4,a5,a6) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiiiiii(index,a1,a2,a3,a4,a5,a6,a7) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiiiiii(index,a1,a2,a3,a4,a5,a6) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiffii(index,a1,a2,a3,a4,a5) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiiif(index,a1,a2,a3,a4,a5) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viffff(index,a1,a2,a3,a4,a5) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viffi(index,a1,a2,a3,a4) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viff(index,a1,a2,a3) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiiiii(index,a1,a2,a3,a4,a5) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiffi(index,a1,a2,a3,a4,a5) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viffiifiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiffff(index,a1,a2,a3,a4,a5,a6) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiffii(index,a1,a2,a3,a4,a5,a6) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiffiiff(index,a1,a2,a3,a4,a5,a6,a7,a8) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiiiff(index,a1,a2,a3,a4,a5,a6) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viffiifff(index,a1,a2,a3,a4,a5,a6,a7,a8) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_d(index) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)();
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiffiii(index,a1,a2,a3,a4,a5,a6,a7) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_vid(index,a1,a2) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiff(index,a1,a2,a3,a4) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_vifff(index,a1,a2,a3,a4) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_ffffffi(index,a1,a2,a3,a4,a5,a6) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viif(index,a1,a2,a3) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_fff(index,a1,a2) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_vifffff(index,a1,a2,a3,a4,a5,a6) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_fiiiii(index,a1,a2,a3,a4,a5) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_fif(index,a1,a2) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiiff(index,a1,a2,a3,a4) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viifiii(index,a1,a2,a3,a4,a5,a6) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiiiiifi(index,a1,a2,a3,a4,a5,a6,a7) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiiffiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viid(index,a1,a2,a3) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_vif(index,a1,a2) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_dii(index,a1,a2) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_iiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_fiii(index,a1,a2,a3) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_diii(index,a1,a2,a3) {
  var sp = stackSave();
  try {
    return getWasmTableEntry(index)(a1,a2,a3);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}

function invoke_viiiiiiiiiiiiiii(index,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15) {
  var sp = stackSave();
  try {
    getWasmTableEntry(index)(a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15);
  } catch(e) {
    stackRestore(sp);
    if (!(e instanceof EmscriptenEH)) throw e;
    _setThrew(1, 0);
  }
}


// include: postamble.js
// === Auto-generated postamble setup entry stuff ===

function callMain() {

  var entryFunction = _main;

  var argc = 0;
  var argv = 0;

  try {

    var ret = entryFunction(argc, argv);

    // if we're not running an evented main loop, it's time to exit
    exitJS(ret, /* implicit = */ true);
    return ret;
  } catch (e) {
    return handleException(e);
  }
}

async function run() {

  preRun();

  if (runDependencies) {
    await resolveRunDependencies();
  }

  var setStatus = Module['setStatus'];
  if (setStatus) {
    setStatus('Running...');
    // Yield to the event loop to allow the browser to paint "Running..."
    await new Promise((resolve) => setTimeout(resolve, 1));
    // Then we want to clear the status text, but only after the rest of this function runs.
    setTimeout(setStatus, 1, '');
  }

  if (ABORT) return;

  initRuntime();

  // No ATMAINS hooks

  Module['onRuntimeInitialized']?.();

  var noInitialRun = Module['noInitialRun'] || false;
  if (!noInitialRun) callMain();

  postRun();
}

var wasmExports;

// With async instantation wasmExports is assigned asynchronously when the
// instance is received.
createWasm().then(() => run());

// end include: postamble.js

