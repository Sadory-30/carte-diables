
var config = {
    style: 'mapbox://styles/cedriclblc/cmx9bfabs00n501s67zgr7xzx',
    accessToken: 'pk.eyJ1IjoiY2VkcmljbGJsYyIsImEiOiJjbXc5aHhvd3IwMjB2MnhzNW5sMmdhaWU0In0.jaaxt2BuXb_CEy6abRwDpA',
    showMarkers: false,
    markerColor: '#3FB1CE',
    projection: 'mercator',
    inset: false,
    theme: 'light',
    use3dTerrain: false,
    auto: false,
    title: 'Où sont formés les Diables Rouges ?',
    subtitle: 'Les 12 académies labellisées Élite 1 et les Diables qu\'elles ont formés',
    byline: 'Cédric Leblanc, Guillaume Ducamp, Alexandre Lehmann – EjL',
    footer: '🔴 Flandre (9) · 🟠 Wallonie (2) · 🟡 Bruxelles (1) | Source : RBFA, Transfermarkt, Pro League (audit mai 2026)',
    chapters: [
        {
            id: 'intro', alignment: 'left', hidden: false,
            title: 'Les 12 meilleures académies du pays', image: '',
            description: 'En mai 2026, la Pro League a labellisé 12 centres de formation « Élite 1 ». Neuf sont flamands, un bruxellois et seulement deux sont wallons.',
            location: { center: [3.6, 50.75], zoom: 7.4, pitch: 0, bearing: 0 }, 
            mapAnimation: 'flyTo', rotateAnimation: false, callback: '',
            onChapterEnter: [
                { layer: 'points_clubs', opacity: 1, duration: 800 },
{ layer: 'noms_clubs', opacity: 1, duration: 800 },
                { layer: 'cols_total', opacity: 0, duration: 500 },
                { layer: 'lab_total', opacity: 0, duration: 300 },
                { layer: 'cols_2000', opacity: 0, duration: 500 },
                { layer: 'lab_2000', opacity: 0, duration: 300 },
                { layer: 'cols_2010', opacity: 0, duration: 500 },
                { layer: 'lab_2010', opacity: 0, duration: 300 },
                { layer: 'cols_2019', opacity: 0, duration: 500 },
                { layer: 'lab_2019', opacity: 0, duration: 300 }
            ],
            onChapterExit: []
        },
        {
            id: 'p2000', alignment: 'left', hidden: false,
            title: '2000-2009', image: '',
            description: 'Durant la décennie 2000, la formation des Diables est assez bien répartie : le Standard (9) devance Bruges (7) et Anderlecht (6).',
            location: { center: [4.1, 50.85], zoom: 7.5, pitch: 45, bearing: -15 },
            mapAnimation: 'flyTo', rotateAnimation: false, callback: '',
            onChapterEnter: [
                { layer: 'points_clubs', opacity: 0, duration: 800 },
{ layer: 'noms_clubs', opacity: 0, duration: 800 },
                { layer: 'cols_total', opacity: 0, duration: 500 },
                { layer: 'lab_total', opacity: 0, duration: 300 },
                { layer: 'cols_2000', opacity: 0.9, duration: 2000 },
                { layer: 'lab_2000', opacity: 1, duration: 1000 },
                { layer: 'cols_2010', opacity: 0, duration: 500 },
                { layer: 'lab_2010', opacity: 0, duration: 300 },
                { layer: 'cols_2019', opacity: 0, duration: 500 },
                { layer: 'lab_2019', opacity: 0, duration: 300 }
            ],
            onChapterExit: []
        },
        {
            id: 'p2010', alignment: 'left', hidden: false,
            title: '2010-2018', image: '',
            description: 'La génération dorée : Anderlecht (9) et Genk (7) prennent le relais. Le Standard ne forme plus que 3 Diables.',
            location: { center: [4.1, 50.85], zoom: 7.5, pitch: 45, bearing: -5 },
            mapAnimation: 'flyTo', rotateAnimation: false, callback: '',
            onChapterEnter: [
                { layer: 'cols_total', opacity: 0, duration: 500 },
                { layer: 'lab_total', opacity: 0, duration: 300 },
                { layer: 'cols_2000', opacity: 0, duration: 500 },
                { layer: 'lab_2000', opacity: 0, duration: 300 },
                { layer: 'cols_2010', opacity: 0.9, duration: 2000 },
                { layer: 'lab_2010', opacity: 1, duration: 1000 },
                { layer: 'cols_2019', opacity: 0, duration: 500 },
                { layer: 'lab_2019', opacity: 0, duration: 300 }
            ],
            onChapterExit: []
        },
        {
            id: 'p2019', alignment: 'left', hidden: false,
            title: '2019-2026', image: '',
            description: 'Aujourd\'hui, 9 Diables sur 10 formés en Belgique sortent de ces 12 académies élites. Anderlecht à lui seul en a formé 17. Charleroi, aucun.',
            location: { center: [4.1, 50.85], zoom: 7.5, pitch: 45, bearing: 10 },
            mapAnimation: 'flyTo', rotateAnimation: false, callback: '',
            onChapterEnter: [
                { layer: 'cols_total', opacity: 0, duration: 500 },
                { layer: 'lab_total', opacity: 0, duration: 300 },
                { layer: 'cols_2000', opacity: 0, duration: 500 },
                { layer: 'lab_2000', opacity: 0, duration: 300 },
                { layer: 'cols_2010', opacity: 0, duration: 500 },
                { layer: 'lab_2010', opacity: 0, duration: 300 },
                { layer: 'cols_2019', opacity: 0.9, duration: 2000 },
                { layer: 'lab_2019', opacity: 1, duration: 1000 }
            ],
            onChapterExit: []
        },
        {
            id: 'wallonie', alignment: 'right', hidden: false,
            title: 'La Wallonie à la traîne', image: '',
            description: 'Au sud du pays, seul le Standard tient encore la comparaison. Le Hainaut, pourtant la province wallonne la plus peuplée, ne compte que 9 Diables formés en 26 ans (dont 4 à Charleroi).',
            location: { center: [5.3, 50.55], zoom: 7.9, pitch: 40, bearing: 20 },
            mapAnimation: 'flyTo', rotateAnimation: false, callback: '',
            onChapterEnter: [
                { layer: 'cols_total', opacity: 0.9, duration: 1500 },
                { layer: 'lab_total', opacity: 1, duration: 1000 },
                { layer: 'cols_2000', opacity: 0, duration: 500 },
                { layer: 'lab_2000', opacity: 0, duration: 300 },
                { layer: 'cols_2010', opacity: 0, duration: 500 },
                { layer: 'lab_2010', opacity: 0, duration: 300 },
                { layer: 'cols_2019', opacity: 0, duration: 500 },
                { layer: 'lab_2019', opacity: 0, duration: 300 }
            ],
            onChapterExit: []
        },
        {
            id: 'bilan', alignment: 'right', hidden: false,
            title: 'Le bilan 2000-2026', image: '',
            description: 'Sur 26 ans, Anderlecht (32), le Standard (19), Bruges et Genk (17 chacun) dominent. La carte de la formation belge penche nettement vers le nord.',
            location: { center: [5.1, 50.95], zoom: 7.2, pitch: 40, bearing: -10 },
            mapAnimation: 'flyTo', rotateAnimation: true, callback: '',
            onChapterEnter: [
                { layer: 'cols_total', opacity: 0.9, duration: 1000 },
                { layer: 'lab_total', opacity: 1, duration: 1000 },
                { layer: 'cols_2000', opacity: 0, duration: 500 },
                { layer: 'lab_2000', opacity: 0, duration: 300 },
                { layer: 'cols_2010', opacity: 0, duration: 500 },
                { layer: 'lab_2010', opacity: 0, duration: 300 },
                { layer: 'cols_2019', opacity: 0, duration: 500 },
                { layer: 'lab_2019', opacity: 0, duration: 300 }
            ],
            onChapterExit: []
        }
    ]
};
 
// ===== Données et calques 3D (ne pas modifier) =====
var clubs3d = {"type": "FeatureCollection", "features": [{"type": "Feature", "properties": {"club": "Club Brugge KV", "region": "Flandre", "total": 17, "p2000": 7, "p2010": 1, "p2019": 9}, "geometry": {"type": "Polygon", "coordinates": [[[3.2245, 51.1945], [3.22414, 51.19802], [3.22304, 51.20148], [3.22123, 51.20481], [3.21874, 51.20797], [3.21562, 51.21091], [3.21191, 51.21356], [3.20768, 51.21588], [3.203, 51.21784], [3.19796, 51.2194], [3.19263, 51.22053], [3.18711, 51.22122], [3.1815, 51.22145], [3.17589, 51.22122], [3.17037, 51.22053], [3.16504, 51.2194], [3.16, 51.21784], [3.15532, 51.21588], [3.15109, 51.21356], [3.14738, 51.21091], [3.14426, 51.20797], [3.14177, 51.20481], [3.13996, 51.20148], [3.13886, 51.19802], [3.1385, 51.1945], [3.13886, 51.19098], [3.13996, 51.18752], [3.14177, 51.18419], [3.14426, 51.18103], [3.14738, 51.17809], [3.15109, 51.17544], [3.15532, 51.17312], [3.16, 51.17116], [3.16504, 51.1696], [3.17037, 51.16847], [3.17589, 51.16778], [3.1815, 51.16755], [3.18711, 51.16778], [3.19263, 51.16847], [3.19796, 51.1696], [3.203, 51.17116], [3.20768, 51.17312], [3.21191, 51.17544], [3.21562, 51.17809], [3.21874, 51.18103], [3.22123, 51.18419], [3.22304, 51.18752], [3.22414, 51.19098], [3.2245, 51.1945]]]}}, {"type": "Feature", "properties": {"club": "RSC Anderlecht", "region": "Bruxelles", "total": 32, "p2000": 6, "p2010": 9, "p2019": 17}, "geometry": {"type": "Polygon", "coordinates": [[[4.34097, 50.8342], [4.34061, 50.83772], [4.33952, 50.84118], [4.33772, 50.84451], [4.33525, 50.84767], [4.33215, 50.85061], [4.32847, 50.85326], [4.32428, 50.85558], [4.31964, 50.85754], [4.31463, 50.8591], [4.30934, 50.86023], [4.30387, 50.86092], [4.2983, 50.86115], [4.29273, 50.86092], [4.28726, 50.86023], [4.28197, 50.8591], [4.27696, 50.85754], [4.27232, 50.85558], [4.26813, 50.85326], [4.26445, 50.85061], [4.26135, 50.84767], [4.25888, 50.84451], [4.25708, 50.84118], [4.25599, 50.83772], [4.25563, 50.8342], [4.25599, 50.83068], [4.25708, 50.82722], [4.25888, 50.82389], [4.26135, 50.82073], [4.26445, 50.81779], [4.26813, 50.81514], [4.27232, 50.81282], [4.27696, 50.81086], [4.28197, 50.8093], [4.28726, 50.80817], [4.29273, 50.80748], [4.2983, 50.80725], [4.30387, 50.80748], [4.30934, 50.80817], [4.31463, 50.8093], [4.31964, 50.81086], [4.32428, 50.81282], [4.32847, 50.81514], [4.33215, 50.81779], [4.33525, 50.82073], [4.33772, 50.82389], [4.33952, 50.82722], [4.34061, 50.83068], [4.34097, 50.8342]]]}}, {"type": "Feature", "properties": {"club": "KRC Genk", "region": "Flandre", "total": 17, "p2000": 4, "p2010": 7, "p2019": 6}, "geometry": {"type": "Polygon", "coordinates": [[[5.57613, 51.005], [5.57576, 51.00852], [5.57467, 51.01198], [5.57287, 51.01531], [5.57039, 51.01847], [5.56728, 51.02141], [5.56358, 51.02406], [5.55937, 51.02638], [5.55471, 51.02834], [5.54969, 51.0299], [5.54438, 51.03103], [5.53889, 51.03172], [5.5333, 51.03195], [5.52771, 51.03172], [5.52222, 51.03103], [5.51691, 51.0299], [5.51189, 51.02834], [5.50723, 51.02638], [5.50302, 51.02406], [5.49932, 51.02141], [5.49621, 51.01847], [5.49373, 51.01531], [5.49193, 51.01198], [5.49084, 51.00852], [5.49047, 51.005], [5.49084, 51.00148], [5.49193, 50.99802], [5.49373, 50.99469], [5.49621, 50.99153], [5.49932, 50.98859], [5.50302, 50.98594], [5.50723, 50.98362], [5.51189, 50.98166], [5.51691, 50.9801], [5.52222, 50.97897], [5.52771, 50.97828], [5.5333, 50.97805], [5.53889, 50.97828], [5.54438, 50.97897], [5.54969, 50.9801], [5.55471, 50.98166], [5.55937, 50.98362], [5.56358, 50.98594], [5.56728, 50.98859], [5.57039, 50.99153], [5.57287, 50.99469], [5.57467, 50.99802], [5.57576, 51.00148], [5.57613, 51.005]]]}}, {"type": "Feature", "properties": {"club": "KAA La Gantoise", "region": "Flandre", "total": 4, "p2000": 1, "p2010": 0, "p2019": 3}, "geometry": {"type": "Polygon", "coordinates": [[[3.77704, 51.0161], [3.77667, 51.01962], [3.77558, 51.02308], [3.77378, 51.02641], [3.7713, 51.02957], [3.76819, 51.03251], [3.76449, 51.03516], [3.76028, 51.03748], [3.75562, 51.03944], [3.75059, 51.041], [3.74529, 51.04213], [3.73979, 51.04282], [3.7342, 51.04305], [3.72861, 51.04282], [3.72311, 51.04213], [3.71781, 51.041], [3.71278, 51.03944], [3.70812, 51.03748], [3.70391, 51.03516], [3.70021, 51.03251], [3.6971, 51.02957], [3.69462, 51.02641], [3.69282, 51.02308], [3.69173, 51.01962], [3.69136, 51.0161], [3.69173, 51.01258], [3.69282, 51.00912], [3.69462, 51.00579], [3.6971, 51.00263], [3.70021, 50.99969], [3.70391, 50.99704], [3.70812, 50.99472], [3.71278, 50.99276], [3.71781, 50.9912], [3.72311, 50.99007], [3.72861, 50.98938], [3.7342, 50.98915], [3.73979, 50.98938], [3.74529, 50.99007], [3.75059, 50.9912], [3.75562, 50.99276], [3.76028, 50.99472], [3.76449, 50.99704], [3.76819, 50.99969], [3.7713, 51.00263], [3.77378, 51.00579], [3.77558, 51.00912], [3.77667, 51.01258], [3.77704, 51.0161]]]}}, {"type": "Feature", "properties": {"club": "Oud-Heverlee Leuven", "region": "Flandre", "total": 3, "p2000": 1, "p2010": 1, "p2019": 1}, "geometry": {"type": "Polygon", "coordinates": [[[4.7369, 50.8669], [4.73654, 50.87042], [4.73545, 50.87388], [4.73365, 50.87721], [4.73118, 50.88037], [4.72808, 50.88331], [4.72439, 50.88596], [4.72019, 50.88828], [4.71555, 50.89024], [4.71054, 50.8918], [4.70525, 50.89293], [4.69977, 50.89362], [4.6942, 50.89385], [4.68863, 50.89362], [4.68315, 50.89293], [4.67786, 50.8918], [4.67285, 50.89024], [4.66821, 50.88828], [4.66401, 50.88596], [4.66032, 50.88331], [4.65722, 50.88037], [4.65475, 50.87721], [4.65295, 50.87388], [4.65186, 50.87042], [4.6515, 50.8669], [4.65186, 50.86338], [4.65295, 50.85992], [4.65475, 50.85659], [4.65722, 50.85343], [4.66032, 50.85049], [4.66401, 50.84784], [4.66821, 50.84552], [4.67285, 50.84356], [4.67786, 50.842], [4.68315, 50.84087], [4.68863, 50.84018], [4.6942, 50.83995], [4.69977, 50.84018], [4.70525, 50.84087], [4.71054, 50.842], [4.71555, 50.84356], [4.72019, 50.84552], [4.72439, 50.84784], [4.72808, 50.85049], [4.73118, 50.85343], [4.73365, 50.85659], [4.73545, 50.85992], [4.73654, 50.86338], [4.7369, 50.8669]]]}}, {"type": "Feature", "properties": {"club": "Standard de Liège", "region": "Wallonie", "total": 19, "p2000": 9, "p2010": 3, "p2019": 7}, "geometry": {"type": "Polygon", "coordinates": [[[5.58587, 50.6099], [5.5855, 50.61342], [5.58442, 50.61688], [5.58263, 50.62021], [5.58018, 50.62337], [5.57709, 50.62631], [5.57343, 50.62896], [5.56925, 50.63128], [5.56463, 50.63324], [5.55965, 50.6348], [5.55439, 50.63593], [5.54894, 50.63662], [5.5434, 50.63685], [5.53786, 50.63662], [5.53241, 50.63593], [5.52715, 50.6348], [5.52217, 50.63324], [5.51755, 50.63128], [5.51337, 50.62896], [5.50971, 50.62631], [5.50662, 50.62337], [5.50417, 50.62021], [5.50238, 50.61688], [5.5013, 50.61342], [5.50093, 50.6099], [5.5013, 50.60638], [5.50238, 50.60292], [5.50417, 50.59959], [5.50662, 50.59643], [5.50971, 50.59349], [5.51337, 50.59084], [5.51755, 50.58852], [5.52217, 50.58656], [5.52715, 50.585], [5.53241, 50.58387], [5.53786, 50.58318], [5.5434, 50.58295], [5.54894, 50.58318], [5.55439, 50.58387], [5.55965, 50.585], [5.56463, 50.58656], [5.56925, 50.58852], [5.57343, 50.59084], [5.57709, 50.59349], [5.58018, 50.59643], [5.58263, 50.59959], [5.58442, 50.60292], [5.5855, 50.60638], [5.58587, 50.6099]]]}}, {"type": "Feature", "properties": {"club": "Royal Antwerp FC", "region": "Flandre", "total": 1, "p2000": 0, "p2010": 0, "p2019": 1}, "geometry": {"type": "Polygon", "coordinates": [[[4.51494, 51.2322], [4.51457, 51.23572], [4.51347, 51.23918], [4.51166, 51.24251], [4.50917, 51.24567], [4.50604, 51.24861], [4.50233, 51.25126], [4.4981, 51.25358], [4.49342, 51.25554], [4.48837, 51.2571], [4.48304, 51.25823], [4.47752, 51.25892], [4.4719, 51.25915], [4.46628, 51.25892], [4.46076, 51.25823], [4.45543, 51.2571], [4.45038, 51.25554], [4.4457, 51.25358], [4.44147, 51.25126], [4.43776, 51.24861], [4.43463, 51.24567], [4.43214, 51.24251], [4.43033, 51.23918], [4.42923, 51.23572], [4.42886, 51.2322], [4.42923, 51.22868], [4.43033, 51.22522], [4.43214, 51.22189], [4.43463, 51.21873], [4.43776, 51.21579], [4.44147, 51.21314], [4.4457, 51.21082], [4.45038, 51.20886], [4.45543, 51.2073], [4.46076, 51.20617], [4.46628, 51.20548], [4.4719, 51.20525], [4.47752, 51.20548], [4.48304, 51.20617], [4.48837, 51.2073], [4.49342, 51.20886], [4.4981, 51.21082], [4.50233, 51.21314], [4.50604, 51.21579], [4.50917, 51.21873], [4.51166, 51.22189], [4.51347, 51.22522], [4.51457, 51.22868], [4.51494, 51.2322]]]}}, {"type": "Feature", "properties": {"club": "KV Mechelen", "region": "Flandre", "total": 6, "p2000": 4, "p2010": 0, "p2019": 2}, "geometry": {"type": "Polygon", "coordinates": [[[4.52896, 51.0372], [4.52859, 51.04072], [4.5275, 51.04418], [4.52569, 51.04751], [4.52322, 51.05067], [4.5201, 51.05361], [4.5164, 51.05626], [4.51219, 51.05858], [4.50753, 51.06054], [4.5025, 51.0621], [4.49719, 51.06323], [4.49169, 51.06392], [4.4861, 51.06415], [4.48051, 51.06392], [4.47501, 51.06323], [4.4697, 51.0621], [4.46467, 51.06054], [4.46001, 51.05858], [4.4558, 51.05626], [4.4521, 51.05361], [4.44898, 51.05067], [4.44651, 51.04751], [4.4447, 51.04418], [4.44361, 51.04072], [4.44324, 51.0372], [4.44361, 51.03368], [4.4447, 51.03022], [4.44651, 51.02689], [4.44898, 51.02373], [4.4521, 51.02079], [4.4558, 51.01814], [4.46001, 51.01582], [4.46467, 51.01386], [4.4697, 51.0123], [4.47501, 51.01117], [4.48051, 51.01048], [4.4861, 51.01025], [4.49169, 51.01048], [4.49719, 51.01117], [4.5025, 51.0123], [4.50753, 51.01386], [4.51219, 51.01582], [4.5164, 51.01814], [4.5201, 51.02079], [4.52322, 51.02373], [4.52569, 51.02689], [4.5275, 51.03022], [4.52859, 51.03368], [4.52896, 51.0372]]]}}, {"type": "Feature", "properties": {"club": "Zulte Waregem", "region": "Flandre", "total": 0, "p2000": 0, "p2010": 0, "p2019": 0}, "geometry": {"type": "Polygon", "coordinates": [[[3.47161, 50.8825], [3.47125, 50.88602], [3.47016, 50.88948], [3.46836, 50.89281], [3.46589, 50.89597], [3.46279, 50.89891], [3.4591, 50.90156], [3.4549, 50.90388], [3.45026, 50.90584], [3.44525, 50.9074], [3.43996, 50.90853], [3.43448, 50.90922], [3.4289, 50.90945], [3.42332, 50.90922], [3.41784, 50.90853], [3.41255, 50.9074], [3.40754, 50.90584], [3.4029, 50.90388], [3.3987, 50.90156], [3.39501, 50.89891], [3.39191, 50.89597], [3.38944, 50.89281], [3.38764, 50.88948], [3.38655, 50.88602], [3.38619, 50.8825], [3.38655, 50.87898], [3.38764, 50.87552], [3.38944, 50.87219], [3.39191, 50.86903], [3.39501, 50.86609], [3.3987, 50.86344], [3.4029, 50.86112], [3.40754, 50.85916], [3.41255, 50.8576], [3.41784, 50.85647], [3.42332, 50.85578], [3.4289, 50.85555], [3.43448, 50.85578], [3.43996, 50.85647], [3.44525, 50.8576], [3.45026, 50.85916], [3.4549, 50.86112], [3.4591, 50.86344], [3.46279, 50.86609], [3.46589, 50.86903], [3.46836, 50.87219], [3.47016, 50.87552], [3.47125, 50.87898], [3.47161, 50.8825]]]}}, {"type": "Feature", "properties": {"club": "KVC Westerlo", "region": "Flandre", "total": 1, "p2000": 1, "p2010": 0, "p2019": 0}, "geometry": {"type": "Polygon", "coordinates": [[[4.96791, 51.0956], [4.96754, 51.09912], [4.96645, 51.10258], [4.96464, 51.10591], [4.96216, 51.10907], [4.95904, 51.11201], [4.95534, 51.11466], [4.95112, 51.11698], [4.94646, 51.11894], [4.94142, 51.1205], [4.93611, 51.12163], [4.9306, 51.12232], [4.925, 51.12255], [4.9194, 51.12232], [4.91389, 51.12163], [4.90858, 51.1205], [4.90354, 51.11894], [4.89888, 51.11698], [4.89466, 51.11466], [4.89096, 51.11201], [4.88784, 51.10907], [4.88536, 51.10591], [4.88355, 51.10258], [4.88246, 51.09912], [4.88209, 51.0956], [4.88246, 51.09208], [4.88355, 51.08862], [4.88536, 51.08529], [4.88784, 51.08213], [4.89096, 51.07919], [4.89466, 51.07654], [4.89888, 51.07422], [4.90354, 51.07226], [4.90858, 51.0707], [4.91389, 51.06957], [4.9194, 51.06888], [4.925, 51.06865], [4.9306, 51.06888], [4.93611, 51.06957], [4.94142, 51.0707], [4.94646, 51.07226], [4.95112, 51.07422], [4.95534, 51.07654], [4.95904, 51.07919], [4.96216, 51.08213], [4.96464, 51.08529], [4.96645, 51.08862], [4.96754, 51.09208], [4.96791, 51.0956]]]}}, {"type": "Feature", "properties": {"club": "R Charleroi SC", "region": "Wallonie", "total": 4, "p2000": 2, "p2010": 2, "p2019": 0}, "geometry": {"type": "Polygon", "coordinates": [[[4.49599, 50.4146], [4.49563, 50.41812], [4.49455, 50.42158], [4.49277, 50.42491], [4.49033, 50.42807], [4.48725, 50.43101], [4.4836, 50.43366], [4.47945, 50.43598], [4.47485, 50.43794], [4.46988, 50.4395], [4.46465, 50.44063], [4.45922, 50.44132], [4.4537, 50.44155], [4.44818, 50.44132], [4.44275, 50.44063], [4.43752, 50.4395], [4.43255, 50.43794], [4.42795, 50.43598], [4.4238, 50.43366], [4.42015, 50.43101], [4.41707, 50.42807], [4.41463, 50.42491], [4.41285, 50.42158], [4.41177, 50.41812], [4.41141, 50.4146], [4.41177, 50.41108], [4.41285, 50.40762], [4.41463, 50.40429], [4.41707, 50.40113], [4.42015, 50.39819], [4.4238, 50.39554], [4.42795, 50.39322], [4.43255, 50.39126], [4.43752, 50.3897], [4.44275, 50.38857], [4.44818, 50.38788], [4.4537, 50.38765], [4.45922, 50.38788], [4.46465, 50.38857], [4.46988, 50.3897], [4.47485, 50.39126], [4.47945, 50.39322], [4.4836, 50.39554], [4.48725, 50.39819], [4.49033, 50.40113], [4.49277, 50.40429], [4.49455, 50.40762], [4.49563, 50.41108], [4.49599, 50.4146]]]}}, {"type": "Feature", "properties": {"club": "K. Saint-Trond VV", "region": "Flandre", "total": 3, "p2000": 0, "p2010": 1, "p2019": 2}, "geometry": {"type": "Polygon", "coordinates": [[[5.20935, 50.8136], [5.20899, 50.81712], [5.2079, 50.82058], [5.20611, 50.82391], [5.20364, 50.82707], [5.20054, 50.83001], [5.19686, 50.83266], [5.19266, 50.83498], [5.18803, 50.83694], [5.18302, 50.8385], [5.17774, 50.83963], [5.17227, 50.84032], [5.1667, 50.84055], [5.16113, 50.84032], [5.15566, 50.83963], [5.15038, 50.8385], [5.14537, 50.83694], [5.14074, 50.83498], [5.13654, 50.83266], [5.13286, 50.83001], [5.12976, 50.82707], [5.12729, 50.82391], [5.1255, 50.82058], [5.12441, 50.81712], [5.12405, 50.8136], [5.12441, 50.81008], [5.1255, 50.80662], [5.12729, 50.80329], [5.12976, 50.80013], [5.13286, 50.79719], [5.13654, 50.79454], [5.14074, 50.79222], [5.14537, 50.79026], [5.15038, 50.7887], [5.15566, 50.78757], [5.16113, 50.78688], [5.1667, 50.78665], [5.17227, 50.78688], [5.17774, 50.78757], [5.18302, 50.7887], [5.18803, 50.79026], [5.19266, 50.79222], [5.19686, 50.79454], [5.20054, 50.79719], [5.20364, 50.80013], [5.20611, 50.80329], [5.2079, 50.80662], [5.20899, 50.81008], [5.20935, 50.8136]]]}}]};
var clubsLabels = {"type": "FeatureCollection", "features": [{"type": "Feature", "properties": {"club": "Club Brugge KV", "region": "Flandre", "total": 17, "p2000": 7, "p2010": 1, "p2019": 9}, "geometry": {"type": "Point", "coordinates": [3.1815, 51.1945]}}, {"type": "Feature", "properties": {"club": "RSC Anderlecht", "region": "Bruxelles", "total": 32, "p2000": 6, "p2010": 9, "p2019": 17}, "geometry": {"type": "Point", "coordinates": [4.2983, 50.8342]}}, {"type": "Feature", "properties": {"club": "KRC Genk", "region": "Flandre", "total": 17, "p2000": 4, "p2010": 7, "p2019": 6}, "geometry": {"type": "Point", "coordinates": [5.5333, 51.005]}}, {"type": "Feature", "properties": {"club": "KAA La Gantoise", "region": "Flandre", "total": 4, "p2000": 1, "p2010": 0, "p2019": 3}, "geometry": {"type": "Point", "coordinates": [3.7342, 51.0161]}}, {"type": "Feature", "properties": {"club": "Oud-Heverlee Leuven", "region": "Flandre", "total": 3, "p2000": 1, "p2010": 1, "p2019": 1}, "geometry": {"type": "Point", "coordinates": [4.6942, 50.8669]}}, {"type": "Feature", "properties": {"club": "Standard de Liège", "region": "Wallonie", "total": 19, "p2000": 9, "p2010": 3, "p2019": 7}, "geometry": {"type": "Point", "coordinates": [5.5434, 50.6099]}}, {"type": "Feature", "properties": {"club": "Royal Antwerp FC", "region": "Flandre", "total": 1, "p2000": 0, "p2010": 0, "p2019": 1}, "geometry": {"type": "Point", "coordinates": [4.4719, 51.2322]}}, {"type": "Feature", "properties": {"club": "KV Mechelen", "region": "Flandre", "total": 6, "p2000": 4, "p2010": 0, "p2019": 2}, "geometry": {"type": "Point", "coordinates": [4.4861, 51.0372]}}, {"type": "Feature", "properties": {"club": "Zulte Waregem", "region": "Flandre", "total": 0, "p2000": 0, "p2010": 0, "p2019": 0}, "geometry": {"type": "Point", "coordinates": [3.4289, 50.8825]}}, {"type": "Feature", "properties": {"club": "KVC Westerlo", "region": "Flandre", "total": 1, "p2000": 1, "p2010": 0, "p2019": 0}, "geometry": {"type": "Point", "coordinates": [4.925, 51.0956]}}, {"type": "Feature", "properties": {"club": "R Charleroi SC", "region": "Wallonie", "total": 4, "p2000": 2, "p2010": 2, "p2019": 0}, "geometry": {"type": "Point", "coordinates": [4.4537, 50.4146]}}, {"type": "Feature", "properties": {"club": "K. Saint-Trond VV", "region": "Flandre", "total": 3, "p2000": 0, "p2010": 1, "p2019": 2}, "geometry": {"type": "Point", "coordinates": [5.1667, 50.8136]}}]};
 
function ajouterColonnes(map) {
    setTimeout(function () {
  map.addLayer({ id: 'points_clubs', type: 'circle', source: 'src_labels', paint: { 'circle-radius': 7, 'circle-color': ["match", ["get", "region"], "Flandre", "#c71e1d", "Wallonie", "#fa8c00", "Bruxelles", "#ffca76", "#ffe59c"], 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1.5, 'circle-opacity': 1, 'circle-stroke-opacity': 1 } });
  map.addLayer({ id: 'noms_clubs', type: 'symbol', source: 'src_labels', layout: { 'text-field': ['get', 'club'], 'text-size': 13, 'text-anchor': 'top', 'text-offset': [0, 0.8], 'text-allow-overlap': true }, paint: { 'text-color': '#333333', 'text-halo-color': '#ffffff', 'text-halo-width': 1.5, 'text-opacity': 1 } });
}, 0);
  var couleur = ["match", ["get", "region"], "Flandre", "#c71e1d", "Wallonie", "#fa8c00", "Bruxelles", "#ffca76", "#ffe59c"];
  ['cols_total','cols_2000','cols_2010','cols_2019','clubs-labels','lab_total','lab_2000','lab_2010','lab_2019'].forEach(function (id) {
    if (map.getLayer(id)) map.removeLayer(id);
  });
  if (!map.getSource('src_clubs3d')) map.addSource('src_clubs3d', { type: 'geojson', data: clubs3d });
  if (!map.getSource('src_labels')) map.addSource('src_labels', { type: 'geojson', data: clubsLabels });
  [['total', 4000], ['p2000', 7000], ['p2010', 7000], ['p2019', 7000]].forEach(function (c) {
    var suffixe = c[0] === 'total' ? 'total' : c[0].slice(1);
    map.addLayer({
      id: 'cols_' + suffixe, type: 'fill-extrusion', source: 'src_clubs3d',
      paint: {
        'fill-extrusion-color': couleur,
        'fill-extrusion-height': ['*', ['get', c[0]], c[1]],
        'fill-extrusion-opacity': 0,
        'fill-extrusion-vertical-gradient': true
      }
    });
    map.addLayer({
      id: 'lab_' + suffixe, type: 'symbol', source: 'src_labels',
      layout: {
        'text-field': ['concat', ['get', 'club'], '\n', ['to-string', ['get', c[0]]], ['case', ['<=', ['get', c[0]], 1], ' Diable', ' Diables']],
        'text-size': 13, 'text-allow-overlap': true, 'text-anchor': 'top', 'text-offset': [0, 0.6]
      },
      paint: { 'text-color': '#333333', 'text-halo-color': '#ffffff', 'text-halo-width': 1.5, 'text-opacity': 0 }
    });
  });
} 
// ===== Réglages pour les petits écrans (téléphone) – version 4 =====
// Ce bloc ne change RIEN quand la carte fait 600 px de large ou plus.
// Nouveauté v4 : la carte vérifie sa largeur à CHAQUE chapitre
// (et plus seulement au chargement), donc le PC garde toujours
// ses réglages d'origine, même si Shorthand a d'abord chargé
// la carte en petit.
// Sur téléphone :
//  - la caméra recule pour montrer toute la Belgique sous le texte ;
//  - noms de clubs courts ; si deux étiquettes se touchent,
//    seule celle du plus gros club s'affiche ;
//  - encadré de texte plus compact.
// Pour ajuster le téléphone : change "zoom" (plus petit = plus loin) ou "center".
var reglagesMobile = {
    
intro:    { center: [4.40, 50.80], zoom: 6.30 },
    
p2000:    { center: [4.40, 50.80], zoom: 6.15 },
    
p2010:    { center: [4.40, 50.80], zoom: 6.15 },
    
p2019:    { center: [4.40, 50.80], zoom: 6.15 },
    
wallonie: { center: [4.90, 50.60], zoom: 6.50 },
    
bilan:    { center: [4.40, 50.80], zoom: 6.15 }
};
var nomsCourts = ['match', ['get', 'club'],
    
'Club Brugge KV', 'Bruges',
    
'RSC Anderlecht', 'Anderlecht',
    
'KRC Genk', 'Genk',
    
'KAA La Gantoise', 'La Gantoise',
    
'Oud-Heverlee Leuven', 'OHL',
    
'Standard de Liège', 'Standard',
    
'Royal Antwerp FC', 'Antwerp',
    
'KV Mechelen', 'Malines',
    
'Zulte Waregem', 'Zulte Waregem',
    
'KVC Westerlo', 'Westerlo',
    
'R Charleroi SC', 'Charleroi',
    
'K. Saint-Trond VV', 'Saint-Trond',
    
['get', 'club']
];
function estMobile() { return window.innerWidth < 600; }
// 1) Caméra : on garde les réglages PC tels quels, et on calcule
//    la version téléphone seulement si la carte est étroite.
config.chapters.forEach(function (chapitre) {
    
if (!chapitre.location) return;
    
chapitre.location.versionMobile = reglagesMobile[chapitre.id];
    
chapitre.mapAnimation = (chapitre.mapAnimation || 'flyTo') + 'Adaptatif';
});
function cameraAdaptee(loc) {
    
var cible = {};
    
for (var cle in loc) { if (cle !== 'versionMobile') cible[cle] = loc[cle]; }
    
var mob = loc.versionMobile;
    
if (estMobile() && mob) {
        
var bonusZoom = Math.log(window.innerWidth / 375) / Math.LN2;
        
cible.center = mob.center;
        
cible.zoom = Math.min(mob.zoom + bonusZoom, loc.zoom);
        
cible.pitch = Math.min(loc.pitch || 0, 35);
        
cible.padding = { top: Math.round(window.innerHeight * 0.45), bottom: 0, left: 0, right: 0 };
    
} else {
        
cible.padding = { top: 0, bottom: 0, left: 0, right: 0 };
    
}
    
return cible;
}
['flyTo', 'easeTo', 'jumpTo'].forEach(function (nom) {
    
mapboxgl.Map.prototype[nom + 'Adaptatif'] = function (loc) {
        
return this[nom](cameraAdaptee(loc));
    
};
});
// 2) Encadré de texte plus compact, seulement sur écran étroit
var styleMobile = document.createElement('style');
styleMobile.textContent = '@media (max-width: 599px) {' +
    
'.step div { padding: 12px 16px !important; font-size: 14px !important; line-height: 1.45 !important; }' +
    
'.step h3 { font-size: 16px !important; line-height: 1.3 !important; margin: 0 0 6px 0 !important; }' +
    
'}';
document.head.appendChild(styleMobile);
// 3) Étiquettes : version courte sur téléphone, version d'origine sur PC
var calquesTexte = [['noms_clubs', 'total'], ['lab_total', 'total'], ['lab_2000', 'p2000'], ['lab_2010', 'p2010'], ['lab_2019', 'p2019']];
var etiquettesOrdi = {};
window.addEventListener('load', function () {
    
if (estMobile()) map.jumpToAdaptatif(config.chapters[0].location);
    
map.on('render', function () {
        
var mobile = estMobile();
        
calquesTexte.forEach(function (c) {
            
var id = c[0], champ = c[1];
            
if (!map.getLayer(id)) return;
            
var tailleActuelle = map.getLayoutProperty(id, 'text-size');
            
if (tailleActuelle !== 11) {
                
// on mémorise la version PC avant d'y toucher
                
etiquettesOrdi[id] = {
                    
field: map.getLayoutProperty(id, 'text-field'),
                    
size: tailleActuelle
                
};
            
}
            
if (mobile && tailleActuelle !== 11) {
                
if (id === 'noms_clubs') {
                    
map.setLayoutProperty(id, 'text-field', nomsCourts);
                
} else {
                    
map.setLayoutProperty(id, 'text-field', ['case', ['==', ['get', champ], 0], '',
                        
['concat', nomsCourts, ' ', ['to-string', ['get', champ]]]]);
                
}
                
map.setLayoutProperty(id, 'text-size', 11);
                
map.setLayoutProperty(id, 'text-allow-overlap', false);
                
map.setLayoutProperty(id, 'symbol-sort-key', ['-', 0, ['get', champ]]);
            
}
            
if (!mobile && tailleActuelle === 11 && etiquettesOrdi[id]) {
                
map.setLayoutProperty(id, 'text-field', etiquettesOrdi[id].field);
                
map.setLayoutProperty(id, 'text-size', etiquettesOrdi[id].size);
                
map.setLayoutProperty(id, 'text-allow-overlap', true);
            
}
            
// sur téléphone, un calque transparent est masqué pour ne pas gêner les autres
            
var visible = (!mobile || map.getPaintProperty(id, 'text-opacity') > 0) ? 'visible' : 'none';
            
if ((map.getLayoutProperty(id, 'visibility') || 'visible') !== visible) {
                
map.setLayoutProperty(id, 'visibility', visible);
            
}
        
});
    
});
});
// ===== Fin des réglages mobile =====
