import { Game } from './types';

export const MINECRAFT_HTML = `
<!DOCTYPE html>
<html style="width:100%;height:100%;background-color:black;">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0">
<title>Minecraft 1.12.2</title>
<script type="text/javascript">
window.disableUserscripts = true;
window.__eaglercraftLoaderClient = {
	container: "game_frame",
	name: "Eaglercraft 1.12",
	file: "net.peytonplayz585.eaglercraft.v1_12.client",
	cid: "bafybeidrnchyech7b26rqhm3tayt7p6mxvl23lzd4f5mcyqda7hbrzyal4",
	path: "",
	download: "https://cdn.jsdelivr.net/gh/genizy/mc@main/data/1.12.2.gz",
	dlSize: 15601341,
	gzip: true
};
</script>
<script type="text/javascript" src="https://cdn.jsdelivr.net/gh/genizy/mc@main/shared/loader.js"></script>
</head>
<body style="margin:0px;width:100%;height:100%;overflow:hidden;background-color:white;">
<div id="game_frame" style="width:100%;height:100%;"></div>
</body>
</html>
`;

export const SUBWAY_SURFERS_HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <base href="https://cdn.jsdelivr.net/gh/bubbls/subwaysurfersmerge/">
    <meta charset="utf-8" />
    <title>Subway Surfers</title>  
    <script>
        window.config = {
            loader: "unity",
            debug: false,
            maxRatio: 16 / 9,
            minRatio: 9 / 16,
            title: "Subway Surfers: San Francisco",
            unityVersion: "2019.4.18f1",
            unityWebglBuildUrl: "SanFrancisco.json",
            fileSize: 35,
            cachedDecompressedFileSizes: {
                "SanFrancisco.asm.code.unityweb": 9077143,
                "SanFrancisco.asm.framework.unityweb": 86369,
                "SanFrancisco.asm.memory.unityweb": 951447,
                "SanFrancisco.data.unityweb": 18323917,
                "SanFrancisco.wasm.code.unityweb": 7279617,
                "SanFrancisco.wasm.framework.unityweb": 90693,
            },
        }; 
    </script>
</head>
<body style="margin:0; padding:0; overflow:hidden; background-color: #000;">
    <script src="master-loader.js"></script>
</body>
</html>
`;

export const SMASH_KARTS_HTML = `
<html>
<base href = "https://cdn.jsdelivr.net/gh/Pok12d/ta@main/sma/">
<body style="margin:0;padding:0;background:#000;overflow:hidden;">
<iframe src="https://smashkarts.io" style="width:100%;height:100%;border:none;"></iframe>
</body>
</html>
`;

export const GRANNY_HTML = `
<html lang="en-us">
<head>
    <title>Granny Original</title>
    <meta charset="utf-8">
    <style>
        body { margin: 0; padding: 0; overflow: hidden; background: #000; }
        iframe { width: 100vw; height: 100vh; border: none; }
    </style>
</head>
<body>
    <iframe src="https://cdn.jsdelivr.net/gh/gru6nny/ohd@main/index.html"></iframe>
</body>
</html>
`;

export const GEOMETRY_DASH_HTML = `
<!DOCTYPE html>
<html>
<head>
    <base href="https://rawcdn.githack.com/genizy/google-class/main/gdlite/">
    <title>Geometry Dash</title>
    <style>body { margin: 0; background: #000; overflow: hidden; }</style>
</head>
<body>
    <div id="gameContainer" style="width: 100vw; height: 100vh;"></div>
    <script src="Build/UnityLoader.js"></script>
    <script>UnityLoader.instantiate("gameContainer", "Build/GeometryDashLite.json");</script>
</body>
</html>
`;

export const BALDI_PLUS_HTML = `
<!DOCTYPE html>
<html>
  <head>
    <base href="https://cdn.jsdelivr.net/gh/genizy/web-port@latest/baldi-plus/">
    <style>body { margin: 0; background: #000; overflow: hidden; }</style>
  </head>
  <body>
    <iframe src="index.html" style="width: 100vw; height: 100vh; border: none;"></iframe>
  </body>
</html>
`;

export const SLOPE_HTML = `
<!DOCTYPE html>
<html>
  <head>
    <base href="https://cdn.jsdelivr.net/gh/scheng123321/tmm-html5-cdn1@51a72f0faa2d9cd524a0c11b4ca368350f988458/slope/">
    <style>body { margin: 0; background: #000; overflow: hidden; }</style>
  </head>
  <body>
    <iframe src="index.html" style="width: 100vw; height: 100vh; border: none;"></iframe>
  </body>
</html>
`;

export const SONIC_EXE_HTML = `
<!DOCTYPE html>
<html>
  <head>
    <base href="https://cdn.jsdelivr.net/gh/genizy/web-port@main/sonic.exe/">
    <style>body { margin: 0; background: #000; overflow: hidden; }</style>
  </head>
  <body>
    <iframe src="index.html" style="width: 100vw; height: 100vh; border: none;"></iframe>
  </body>
</html>
`;

export const STICKMAN_HOOK_HTML = `
<!DOCTYPE html>
<html>
  <head>
    <base href="https://cdn.jsdelivr.net/gh/genizy/google-class@cd06df26d3c4d9f73c8151fc13f7b2dc27f3adda/stickman-hook/">
    <style>body { margin: 0; background: #000; overflow: hidden; }</style>
  </head>
  <body>
    <iframe src="index.html" style="width: 100vw; height: 100vh; border: none;"></iframe>
  </body>
</html>
`;

export const SLENDER_HTML = `
<!DOCTYPE html>
<html>
<head>
    <base href="https://cdn.jsdelivr.net/gh/genizy/web-port@main/slender/">
    <style>body { margin: 0; background: #000; overflow: hidden; }</style>
</head>
<body>
    <iframe src="index.html" style="width: 100vw; height: 100vh; border: none;"></iframe>
</body>
</html>
`;

export const FNAF1_HTML = `
<!DOCTYPE html>
<html>
<head><style>body{margin:0;background:black;overflow:hidden;}iframe{width:100vw;height:100vh;border:none;}</style></head>
<body><iframe src="https://raw.githack.com/irv77/hd_fnaf/main/1/index.html"></iframe></body>
</html>
`;

export const FNAF2_HTML = `
<!DOCTYPE html>
<html>
<head><base href="https://cdn.jsdelivr.net/gh/genizy/fnaf@latest/2/"><style>body{margin:0;background:black;overflow:hidden;}iframe{width:100vw;height:100vh;border:none;}</style></head>
<body><iframe src="index.html"></iframe></body>
</html>
`;

export const FNAF3_HTML = `
<!DOCTYPE html>
<html>
<head><base href="https://cdn.jsdelivr.net/gh/genizy/fnaf@latest/3/"><style>body{margin:0;background:black;overflow:hidden;}iframe{width:100vw;height:100vh;border:none;}</style></head>
<body><iframe src="index.html"></iframe></body>
</html>
`;

export const FNAF4_HTML = `
<!DOCTYPE html>
<html>
<head><base href="https://cdn.jsdelivr.net/gh/genizy/fnaf@latest/4/"><style>body{margin:0;background:black;overflow:hidden;}iframe{width:100vw;height:100vh;border:none;}</style></head>
<body><iframe src="index.html"></iframe></body>
</html>
`;

export const FNAF_SL_HTML = `
<!DOCTYPE html>
<html>
<head><base href="https://cdn.jsdelivr.net/gh/genizy/fnaf@main/sl/"><style>body{margin:0;background:black;overflow:hidden;}iframe{width:100vw;height:100vh;border:none;}</style></head>
<body><iframe src="index.html"></iframe></body>
</html>
`;

export const SOCCER_RANDOM_HTML = `
<!DOCTYPE html> <html> <head> <meta charset="UTF-8"> <title>Soccer Random</title> <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no"> <meta name="generator" content="Construct 3"> <link rel="stylesheet" href="https://471058263-725410472258601738.preview.editmysite.com/uploads/b/139890129-510930859892590631/files/style.css" type="text/css"> <style>body{background-color:black;margin:0;overflow:hidden;}</style><script> window.addEventListener("keydown", function(e) { if([32, 37, 38, 39, 40].indexOf(e.keyCode) > -1) { e.preventDefault(); } }, false); </script> </head> <body> <div id="fb-root"></div> <script src="https://471058263-725410472258601738.preview.editmysite.com/uploads/b/139890129-510930859892590631/files/box2d.wasm.js"></script> <noscript> <div id="notSupportedWrap"> <h2 id="notSupportedTitle">This content requires JavaScript</h2> <p class="notSupportedMessage">JavaScript appears to be disabled. Please enable it to view this content.</p> </div> </noscript> <script src="https://471058263-725410472258601738.preview.editmysite.com/uploads/b/139890129-510930859892590631/files/scripts/supportcheck.js"></script> <script src="https://471058263-725410472258601738.preview.editmysite.com/uploads/b/139890129-510930859892590631/files/scripts/offlineclient.js" type="module"></script> <script src="https://471058263-725410472258601738.preview.editmysite.com/uploads/b/139890129-510930859892590631/files/scripts/main.js" type="module"></script> <script src="https://471058263-725410472258601738.preview.editmysite.com/uploads/b/139890129-510930859892590631/files/scripts/register-sw.js" type="module"></script> <script src="https://s3.amazonaws.com/production-assetsbucket-8ljvyr1xczmb/addc4348-16c2-4645-9dff-f99b962e39ef%2Fscr.js"></script> </body> </html>
`;

export const FNAF_UCN_HTML = `
<!DOCTYPE html>
<html>
<head><base href="https://cdn.jsdelivr.net/gh/genizy/fnaf@latest/ucn/"><style>body{margin:0;background:black;overflow:hidden;}iframe{width:100vw;height:100vh;border:none;}</style></head>
<body><iframe src="index.html"></iframe></body>
</html>
`;

export const GAMES: Game[] = [
  {
    id: 'minecraft-1-12-2',
    title: 'Minecraft 1.12.2',
    category: 'Sandbox',
    description: 'The legendary sandbox game where you can build, explore, and survive. Runs directly in your browser unblocked.',
    thumbnail: 'https://images.unsplash.com/photo-1587573089734-09cb69c0f2b4?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: MINECRAFT_HTML,
    tags: ['Survival', 'Creative', 'Sandbox']
  },
  {
    id: 'fnaf-ucn',
    title: "Five Nights at Freddy's UCN",
    category: 'Horror',
    description: "The ultimate FNaF mashup with 50 selectable characters. Customize your horror experience.",
    thumbnail: 'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: FNAF_UCN_HTML,
    tags: ['Horror', 'Survival', 'Point & Click']
  },
  {
    id: 'soccer-random',
    title: 'Soccer Random',
    category: 'Sports',
    description: 'Hilarious physics-based 2-player soccer game. Unpredictable fun for you and a friend.',
    thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: SOCCER_RANDOM_HTML,
    tags: ['Sports', 'Physics', '2-Player']
  },
  {
    id: 'subway-surfers-sf',
    title: 'Subway Surfers: San Francisco',
    category: 'Action',
    description: 'Escape the inspector in the foggy streets of San Francisco in this world-famous runner.',
    thumbnail: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: SUBWAY_SURFERS_HTML,
    tags: ['Runner', 'Action', 'Arcade']
  },
  {
    id: 'smash-karts',
    title: 'Smash Karts',
    category: 'Action',
    description: '3D multiplayer kart battle arena. Drive fast, fire rockets, and survive the chaos.',
    thumbnail: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: SMASH_KARTS_HTML,
    tags: ['Multiplayer', 'Kart', 'Action']
  },
  {
    id: 'granny-original',
    title: 'Granny',
    category: 'Horror',
    description: 'Survive five days in Granny\'s house. Be quiet, she hears everything.',
    thumbnail: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: GRANNY_HTML,
    tags: ['Horror', 'Survival', 'Stealth']
  },
  {
    id: 'geometry-dash-lite',
    title: 'Geometry Dash',
    category: 'Action',
    description: 'Jump and fly through danger in this rhythm-based platformer.',
    thumbnail: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: GEOMETRY_DASH_HTML,
    tags: ['Rhythm', 'Action', 'Hardcore']
  },
  {
    id: 'fnaf-1',
    title: "Five Nights at Freddy's",
    category: 'Horror',
    description: "The original horror classic. Survive the night shift at Fazbear's Pizza.",
    thumbnail: 'https://images.unsplash.com/photo-1611003228941-98a52e66f2ff?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: FNAF1_HTML,
    tags: ['Horror', 'Survival']
  },
  {
    id: 'fnaf-2',
    title: "Five Nights at Freddy's 2",
    category: 'Horror',
    description: "Bigger, scarier, and with more animatronics. Watch the vents.",
    thumbnail: 'https://images.unsplash.com/photo-1563206767-5b18f218e7de?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: FNAF2_HTML,
    tags: ['Horror', 'Survival']
  },
  {
    id: 'fnaf-3',
    title: "Five Nights at Freddy's 3",
    category: 'Horror',
    description: "30 years later, the legend lives on. Survive the horror attraction.",
    thumbnail: 'https://images.unsplash.com/photo-1582266255745-9e1ffa9e4d08?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: FNAF3_HTML,
    tags: ['Horror', 'Survival']
  },
  {
    id: 'fnaf-4',
    title: "Five Nights at Freddy's 4",
    category: 'Horror',
    description: "The horror follows you home. Listen closely at the doors.",
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: FNAF4_HTML,
    tags: ['Horror', 'Survival']
  },
  {
    id: 'fnaf-sl',
    title: "FNaF: Sister Location",
    category: 'Horror',
    description: "Welcome to Circus Baby's Pizza World. More interactive, more terrifying.",
    thumbnail: 'https://images.unsplash.com/photo-1570303345338-e1f0eddf4946?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: FNAF_SL_HTML,
    tags: ['Horror', 'Survival']
  },
  {
    id: 'slope-unblocked',
    title: 'Slope',
    category: 'Action',
    description: 'Control a ball down a steep slope. High speed, infinite thrill.',
    thumbnail: 'https://images.unsplash.com/photo-1616091216791-a5360b5fc78a?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: SLOPE_HTML,
    tags: ['Action', '3D', 'High Speed']
  },
  {
    id: 'sonic-exe',
    title: 'Sonic.exe',
    category: 'Horror',
    description: 'The infamous creepypasta classic. Experience the dark side of Sonic.',
    thumbnail: 'https://images.unsplash.com/photo-1605898835373-023bbba75655?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: SONIC_EXE_HTML,
    tags: ['Horror', 'Retro']
  },
  {
    id: 'stickman-hook',
    title: 'Stickman Hook',
    category: 'Action',
    description: 'Swing, jump, and hook your way through challenging levels.',
    thumbnail: 'https://images.unsplash.com/photo-1512412085922-3023e80ce279?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: STICKMAN_HOOK_HTML,
    tags: ['Physics', 'Action', 'Skill']
  },
  {
    id: 'slender-horror',
    title: 'Slender',
    category: 'Horror',
    description: 'Collect the 8 pages while avoiding the Slender Man.',
    thumbnail: 'https://images.unsplash.com/photo-1505633560263-93e395346823?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: SLENDER_HTML,
    tags: ['Horror', 'Survival']
  },
  {
    id: 'baldi-basics-plus',
    title: "Baldi's Basics Plus",
    category: 'Horror',
    description: "Expanded roguelike survival horror. Collect notebooks and avoid Baldi.",
    thumbnail: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=400&h=300&auto=format&fit=crop',
    isCustomHtml: true,
    htmlContent: BALDI_PLUS_HTML,
    tags: ['Horror', 'Survival']
  }
];