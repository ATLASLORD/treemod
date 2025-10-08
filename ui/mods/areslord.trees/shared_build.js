var newBuild = {

    "/pa/units/air/streefer/streefer.json": ["air", 0, { row: 0, column: 5 }],
    "/pa/units/land/hovertree/hovertree.json": ["vehicle", 0, { row: 0, column: 6 }],
    "/pa/units/land/harvester/harvester.json": ["bot", 0, { row: 0, column: 9 }],
    "/pa/units/land/harvester/harvester.json": ["vehicle", 0, { row: 0, column: 5 }],
    "/pa/units/land/silo/silo.json": ["combat", 0, { row: 1, column: 6 }],
    "/pa/units/land/tree_launcher/tree_launcher.json": ["combat", 0, { row: 0, column: 6 }],
    "/pa/units/air/tree_planter_heavy/tree_planter_heavy.json": ["air", 0, { row: 0, column: 4 }],
    "/pa/units/land/hovertruck_big/hovertruck_big.json": ["vehicle", 0, { row: 0, column: 7 }]


}
if (Build && Build.HotkeyModel && Build.HotkeyModel.SpecIdToGridMap) {
    _.extend(Build.HotkeyModel.SpecIdToGridMap, newBuild);
}