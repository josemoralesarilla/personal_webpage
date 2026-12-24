// research-map 1.1.0, https://github.com/xuyiqing/research-map
// Adapted for josemoralesarilla.com from research-map 1.1.0 by Yiqing Xu (MIT license; see LICENSE).
// Local changes are marked "local:". A mark's shape says what a work is (circle: research; square: policy
// report) and its fill says where it stands (solid: published or accepted; ring with a dot: revise and
// resubmit; hollow: working paper; dashed: in progress). The key under the map is also a filter, and the
// timeline ends in pipeline columns.
// A page that lists the works itself can work with the map (data built with embed: true). The map's box
// then sends three events: "rmap:select" when the reader selects a mark (detail.key; call preventDefault()
// and no card opens), "rmap:theme" when they select a theme (detail.theme, an id or null), and "rmap:ready"
// after each drawing. With a mouse or the keyboard a mark is selected at once. On a touch screen the first
// tap opens a short card that says which work it is, and a second tap, or the card's button, selects it. The page can call box.rmapTheme(id or null) to show one theme, and
// box.rmapPoint(key or null) to point at a work.
// research-map: draws the map that build.py lays out. build.py puts the data and the styles into this
// file (the two placeholders below) and writes the result to site/research-map.js.
// Each theme is a bubble and each paper a dot (filled: published; hollow: working paper). Pointing at a
// dot shows its title and the papers it is linked to; clicking it opens a card. Clicking a bubble or a
// theme name shows only that theme. Map / Timeline switches the view. With layout: overlap the bubbles
// are overlapping circles, and a paper in two themes sits where they overlap. With layout: network each
// theme is a hub, each paper hangs from its hub on a line with a few words under its dot, and a click on a
// paper or a hub shows dotted lines to the other themes a paper speaks to. With where:, buttons above the
// map light up the papers set in one place. With timeline: beside, a
// wide box shows the map and the timeline side by side, and what you point at shows in both. A narrow screen (a phone) gets the
// same map turned on its side: themes stacked down the page, years running down the timeline.
(function () {
  var ALL = [{"owner":"Jose Morales-Arilla","style":"bubbles","layouts":{"wide":{"W":885,"H":443,"Ht":443,"map":[[409.1,337.0],[297.1,247.4],[526.5,141.1],[517.5,112.9],[372.2,103.3],[355.9,86.9],[592.2,273.6],[358.1,147.1],[348.9,108.2],[266.8,272.0],[421.4,318.1],[455.5,336.1],[419.6,357.3],[598.4,252.1],[386.9,118.4],[498.5,124.0],[441.8,358.5],[305.6,118.2],[498.4,101.9],[312.9,97.6],[567.5,238.0],[379.2,139.4],[342.6,129.6],[334.9,150.8],[365.1,123.9],[321.6,134.6],[335.2,91.6],[562.5,275.7],[576.9,257.6],[328.4,114.1],[431.9,338.6],[289.2,269.0],[274.6,251.3]],"time":[[687.3,285.5],[687.3,362.5],[687.3,131.5],[608.5,131.5],[598.0,44.0],[598.0,65.0],[559.2,208.5],[548.7,54.5],[569.7,54.5],[509.9,362.5],[509.9,285.5],[460.7,285.5],[755.7,285.5],[755.7,208.5],[787.2,44.0],[776.7,131.5],[776.7,285.5],[745.2,44.0],[755.7,131.5],[745.2,65.0],[776.7,208.5],[766.2,44.0],[845.0,44.0],[866.0,44.0],[824.0,65.0],[845.0,65.0],[824.0,44.0],[855.5,208.5],[834.5,208.5],[619.0,44.0],[411.4,285.5],[362.1,362.5],[165.0,362.5]],"ghost":[],"labels":[{"x":339.8,"y":24.5,"size":16.5,"lines":["Political economy","of autocracy"],"w":157,"anchor":"middle"},{"x":524.5,"y":45.4,"size":13.9,"lines":["Sanctions and","external pressure"],"w":132,"anchor":"middle"},{"x":644.8,"y":265.9,"size":14.3,"lines":["Migration and refugees"],"w":176,"anchor":"start"},{"x":429.9,"y":416.1,"size":14.7,"lines":["Trade, geography","and development"],"w":132,"anchor":"middle"},{"x":220.2,"y":266.5,"size":13.9,"lines":["Data and measurement"],"w":156,"anchor":"end"}],"halos":[{"x":339.8,"y":115.5,"r":64.0},{"x":524.5,"y":112.9,"r":43.5},{"x":588.5,"y":260.9,"r":46.3},{"x":429.9,"y":350.6,"r":48.8},{"x":273.8,"y":261.6,"r":43.5}],"axis":{"left":165,"right":40,"top":8,"lane":77.0,"y0":2017,"y1":2029,"names":[["Political economy","of autocracy"],["Sanctions and","external pressure"],["Migration and","refugees"],["Trade, geography","and development"],["Data and","measurement"]],"last":2026,"gap":1.6,"ticks":[[2027,"Accepted"],[2028,"Working papers"],[2029,"In progress"]]}},"tall":{"W":390,"H":493,"Ht":575,"map":[[306.1,246.1],[224.2,112.8],[117.9,342.1],[100.9,314.1],[104.6,169.3],[125.6,163.3],[236.0,417.6],[91.5,132.6],[119.9,183.7],[228.1,90.3],[300.8,225.0],[311.1,273.4],[325.9,256.4],[241.8,396.8],[79.5,198.6],[89.7,333.2],[344.6,243.7],[71.2,139.2],[78.8,313.9],[113.4,126.1],[219.4,378.9],[67.0,162.4],[86.9,153.7],[83.4,176.6],[99.6,192.5],[63.7,183.1],[128.5,140.6],[253.0,377.0],[219.9,401.6],[107.1,148.2],[324.5,233.4],[245.8,104.9],[248.8,82.4]],"time":[[280.4,429.5],[342.8,429.5],[155.6,429.5],[155.6,390.0],[82.7,379.5],[82.7,400.5],[218.0,350.5],[82.7,350.5],[103.7,350.5],[342.8,321.5],[280.4,321.5],[280.4,292.5],[269.9,469.0],[207.5,469.0],[82.7,479.5],[166.1,469.0],[290.9,469.0],[82.7,458.5],[145.1,469.0],[103.7,479.5],[228.5,469.0],[103.7,458.5],[103.7,508.5],[82.7,529.5],[103.7,529.5],[82.7,550.5],[82.7,508.5],[228.5,529.5],[207.5,529.5],[103.7,379.5],[280.4,263.5],[342.8,234.5],[342.8,127.5]],"ghost":[],"labels":[{"x":92.3,"y":64.4,"size":16.5,"lines":["Political economy","of autocracy"],"w":157,"anchor":"middle"},{"x":89.7,"y":399.5,"size":13.9,"lines":["Sanctions and","external pressure"],"w":132,"anchor":"middle"},{"x":237.7,"y":466.7,"size":14.3,"lines":["Migration","and refugees"],"w":96,"anchor":"middle"},{"x":372.2,"y":138.0,"size":14.7,"lines":["Trade,","geography","and","development"],"w":91,"anchor":"end"},{"x":238.4,"y":21.9,"size":13.9,"lines":["Data and","measurement"],"w":86,"anchor":"middle"}],"halos":[{"x":92.3,"y":155.4,"r":64.0},{"x":89.7,"y":340.1,"r":43.5},{"x":237.7,"y":404.1,"r":46.3},{"x":327.4,"y":245.6,"r":48.8},{"x":238.4,"y":89.4,"r":43.5}],"axis":{"tall":true,"left":62,"top":113,"colw":62.4,"y0":2017,"y1":2029,"names":[["Political","economy of","autocracy"],["Sanctions and","external","pressure"],["Migration and","refugees"],["Trade, geography","and development"],["Data and","measurement"]],"fs":12.5,"off":[0,49,0,49,0],"years":[[2017,127.5],[2018,155.0],[2019,181.0],[2020,207.0],[2021,234.5],[2022,263.5],[2023,292.5],[2024,321.5],[2025,350.5],[2026,390.0],[2027,429.5],[2028,469.0],[2029,529.5]],"last":2026,"ticks":[[2027,"Accepted"],[2028,"Working papers"],[2029,"In progress"]]}}},"name":"research","embed":1,"go":"Go to the paper in the list","themes":[{"id":"autocracy","name":"Political economy of autocracy","color":"#005494"},{"id":"sanctions","name":"Sanctions and external pressure","color":"#862e50"},{"id":"migration","name":"Migration and refugees","color":"#de7a3c"},{"id":"trade","name":"Trade, geography and development","color":"#1da09a"},{"id":"data","name":"Data and measurement","color":"#806ed0"}],"papers":[{"id":"remoteness-book","t":"Overcoming remoteness: How isolation affects economic development, and what can be done about it","h":"","a":[],"v":"Cambridge University Press","y":"","w":false,"st":"accepted","co":"Sebasti\u00e1n Bustos and Ricardo Hausmann","u":"","s":"","ab":"","f":"","th":3},{"id":"urban-inequality","t":"The Urban Inequality Dataset: A remote-sensing approach to economic disparities within cities","h":"","a":[],"v":"Scientific Data","y":"","w":false,"st":"accepted","co":"Ana Ibarra","u":"","s":"","ab":"","f":"","th":4},{"id":"sanctions-displacement","t":"Identifying Economic and Displacement Effects of US Sanctions: Subnational Evidence from Venezuela\u2019s Oil Producing Regions","h":"","a":[],"v":"Latin American Policy","y":"","w":false,"st":"accepted","co":"Miguel Angel Santos and Zinedine Partipilo Cornielles","u":"https://egobiernoytp.tec.mx/sites/default/files/2026-08/Identifying_Economic_Migration_Effects_US.pdf","s":"","ab":"","f":"","th":1},{"id":"sanctions-book","t":"From Collective Punishment to Constraints on Authority: Rethinking the Impact of US Sanctions on Venezuela","h":"","a":[],"v":"Cambridge University Press","y":"2026","w":false,"st":"published","co":"Miguel Angel Santos and Zinedine Partipilo Cornielles","go":"Read the book","u":"https://www.cambridge.org/core/elements/from-collective-punishment-to-constraints-on-authority/DC9C90202711E87EFF4E39CE38F30AE6","s":"","ab":"","f":"","th":1},{"id":"captured-councils","t":"Captured participatory institutions: Theory and evidence from Venezuela\u2019s Consejos Comunales","h":"","a":[],"v":"American Journal of Political Science","y":"2026","w":false,"st":"published","co":"Jared Abbott","u":"https://doi.org/10.1111/ajps.70077","s":"","ab":"","f":"","th":0},{"id":"securing-democracy","t":"How to Secure Venezuelan Democracy","h":"","a":[],"v":"Journal of Democracy","y":"2026","w":false,"st":"published","go":"Read the article","u":"https://muse.jhu.edu/article/986022","s":"","ab":"","f":"","th":0},{"id":"climate-matching","t":"Escaping from hardship, searching for comfort: Climate matching in refugees\u2019 destination choices","h":"","a":[],"v":"Journal of Development Economics","y":"2025","w":false,"st":"published","co":"Diego Martin and Alvaro Morales","aw":"Most Influential Publication in the Faculty of Social Science, Tecnol\u00f3gico de Monterrey, 2025","u":"https://www.sciencedirect.com/science/article/abs/pii/S0304387825000513","s":"","ab":"","f":"","th":2},{"id":"campaign-visits","t":"Opponent campaign visits in dominant party regimes","h":"","a":[],"v":"Journal of Politics","y":"2025","w":false,"st":"published","u":"https://www.journals.uchicago.edu/doi/10.1086/732950","s":"","ab":"","f":"","th":0},{"id":"transparent-corruption","t":"Transparent corruption: The effect of illicit connections and trusted references on the demand for bureaucratic intermediation","h":"","a":[],"v":"Journal of Experimental Political Science","y":"2025","w":false,"st":"published","co":"Ana Ibarra","u":"https://www.cambridge.org/core/journals/journal-of-experimental-political-science/article/transparent-corruption-the-effect-of-illicit-connections-and-trusted-references-on-the-demand-for-bureaucratic-intermediation/9A8AE3B8DC397E55B8931B257795741E","s":"","ab":"","f":"","th":0},{"id":"glocal","t":"GLocal: A global development dataset of subnational administrative areas","h":"","a":[],"v":"Scientific Data","y":"2024","w":false,"st":"published","co":"Shreyas Gadgin Matha","u":"https://www.nature.com/articles/s41597-024-03539-y","s":"","ab":"","f":"","th":4},{"id":"amlo-nafta","t":"Gains from globalization and economic nationalism: AMLO versus NAFTA in the 2006 Mexican elections","h":"","a":[],"v":"Economics and Politics","y":"2024","w":false,"st":"published","co":"Sebasti\u00e1n Bustos","u":"https://onlinelibrary.wiley.com/doi/abs/10.1111/ecpo.12236","s":"","ab":"","f":"","th":3},{"id":"drug-war-exports","t":"Export side effects of wars on organized crime: The case of Mexico","h":"","a":[],"v":"Journal of International Economics","y":"2023","w":false,"st":"published","co":"Jes\u00fas Gorr\u00edn and Bernardo Ricca","u":"https://www.sciencedirect.com/science/article/abs/pii/S0022199623000612","s":"","ab":"","f":"","th":3},{"id":"direct-flights","t":"Direct flights, trade and specialization","h":"","a":[],"v":"Oxford Bulletin of Economics and Statistics","y":"","w":true,"st":"rr","co":"Sebasti\u00e1n Bustos","u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5507340","s":"","ab":"","f":"","th":3},{"id":"industrial-matching","t":"Industrial Matching in Refugees\u2019 Settlement Choices: Evidence from Venezuelans in Colombia","h":"","a":[],"v":"World Development","y":"","w":true,"st":"rr","co":"Rui Alleyne and Omar Hammoud Gallego","u":"https://egobiernoytp.tec.mx/sites/default/files/2026-08/Industrial_Matching_Refugees_Settlement_Choices.pdf","s":"","ab":"","f":"","th":2},{"id":"crisis-favoritism","t":"Autocrats in crisis mode: Strategic favoritism during economic shocks","h":"","a":[],"v":"","y":"","w":true,"st":"working","u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5670570","s":"","ab":"","f":"","th":0},{"id":"sanction-proofing","t":"Welfare-enhancing sanction-proofing strategies: Theory and Evidence from Venezuela","h":"","a":[],"v":"","y":"","w":true,"st":"working","u":"","s":"","ab":"","f":"","th":1},{"id":"proximity-contracts","t":"Proximity as a Substitute of Contract Enforcement in Specialized Trade","h":"","a":[],"v":"","y":"","w":true,"st":"working","co":"Luis Espinoza-Bardales","u":"https://egobiernoytp.tec.mx/sites/default/files/2025-11/Proximity_Substitute_Contract_Enforcement_Specialized_Trade.pdf","s":"","ab":"","f":"","th":3},{"id":"clientelism-retaliation","t":"Vulnerability, fear of retaliation and clientelism: Organizer identity and the backfire of solidarity","h":"","a":[],"v":"","y":"","w":true,"st":"working","co":"Salvador Traettino","u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4796587","s":"","ab":"","f":"","th":0},{"id":"icc-killings","t":"Effective Threat, Ineffective Action: The Narrow Influence of the ICC on State Killings in Venezuela","h":"","a":[],"v":"","y":"","w":true,"st":"working","co":"Rui Alleyne","u":"https://egobiernoytp.tec.mx/sites/default/files/2026-08/Effective_Threat_Ineffective_Action.pdf","s":"","ab":"","f":"","th":1},{"id":"election-night","t":"Break Democracy in Case of Emergency: Theory and Venezuelan Evidence on Election-Night Information Asymmetries","h":"","a":[],"v":"","y":"","w":true,"st":"working","co":"Zinedine Partipilo Cornielles","u":"https://egobiernoytp.tec.mx/sites/default/files/2026-08/Information_Asymmetries_Outside_Options_Election.pdf","s":"","ab":"","f":"","th":0},{"id":"transit-routes","t":"Economic Resilience of Migrants\u2019 Transit Routes: Evidence from Venezuela\u2019s Refugee Shock","h":"","a":[],"v":"","y":"","w":true,"st":"working","co":"Victoria Calder\u00f3n and Ariadna Moro","u":"https://egobiernoytp.tec.mx/sites/default/files/2026-08/Economic_Resilience_Migrants_Transit_Routes.pdf","s":"","ab":"","f":"","th":2},{"id":"coalition-trimming","t":"Coalition trimming in spiraling economies: The case of Venezuela\u2019s Oil Czar","h":"","a":[],"v":"","y":"","w":true,"st":"working","co":"Jes\u00fas Dabo\u00edn and Ra\u00fal Duarte","u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4790241","s":"","ab":"","f":"","th":0},{"id":"calamities","t":"Favoritism during calamities: Theory and global evidence from natural disasters","h":"","a":[],"v":"","y":"","w":true,"st":"progress","u":"","s":"","ab":"","f":"","th":0},{"id":"capital-cities","t":"Defend the palace: Autocratic favors towards and within capital cities","h":"","a":[],"v":"","y":"","w":true,"st":"progress","u":"","s":"","ab":"","f":"","th":0},{"id":"elite-redistribution","t":"Elite redistribution as crisis management: How rents were spread during Venezuela\u2019s collapse","h":"","a":[],"v":"","y":"","w":true,"st":"progress","u":"","s":"","ab":"","f":"","th":0},{"id":"usurpation-devices","t":"Participatory institutions as usurpation devices: The case of Venezuela\u2019s Consejos Comunales","h":"","a":[],"v":"","y":"","w":true,"st":"progress","u":"","s":"","ab":"","f":"","th":0},{"id":"after-chavez","t":"Disappointment or alienation: Individual preferences and behavior after voting on Hugo Ch\u00e1vez","h":"","a":[],"v":"","y":"","w":true,"st":"progress","u":"","s":"","ab":"","f":"","th":0},{"id":"tren-de-aragua","t":"Refugee shocks and the diffusion of organized crime: Evidence from Tren de Aragua in Latin America","h":"","a":[],"v":"","y":"","w":true,"st":"progress","u":"","s":"","ab":"","f":"","th":2},{"id":"return-migration","t":"Cross-generation return migration: Evidence from Venezuela\u2019s refugee shock","h":"","a":[],"v":"","y":"","w":true,"st":"progress","u":"","s":"","ab":"","f":"","th":2},{"id":"machado-case","t":"Defying the odds: Mar\u00eda Corina Machado and Venezuela\u2019s 2024 Election","h":"","a":[],"v":"Harvard Kennedy School Teaching Case Study","y":"2026","w":false,"st":"published","co":"Bethany Romano and Dan Levy (faculty lead)","go":"See the case","u":"https://case.hks.harvard.edu/defying-the-odds-maria-corina-machado-and-venezuela-s-2024-election/","s":"","ab":"","f":"","th":0},{"id":"hpe-chapter","t":"Economic Development in Historical Political Economy","h":"","a":[],"v":"The Oxford Handbook of Historical Political Economy","y":"2022","w":false,"st":"published","co":"Joan Ricart-Huguet and Leonard Wantchekon","go":"Read the chapter","u":"https://academic.oup.com/edited-volume/44005/chapter-abstract/396764599?redirectedFrom=fulltext","s":"","ab":"","f":"","th":3},{"id":"remote-work-postings","t":"Is remote work in high demand? Evidence from job postings during COVID-19","h":"","a":[],"v":"ACM's COMPASS 2021 Papers and Proceedings","y":"2021","w":false,"st":"published","co":"Carlos Dabo\u00edn","u":"https://dl.acm.org/doi/10.1145/3460112.3471984","s":"","ab":"","f":"","th":4},{"id":"worker-safety-case","t":"Improving Worker Safety in the Era of Machine Learning","h":"","a":[],"v":"Harvard Business School Teaching Case Study","y":"2017","w":false,"st":"published","co":"Michael Toffel, Dan Levy and Matthew Johnson","go":"See the case","u":"https://www.hbs.edu/faculty/Pages/item.aspx?num=53417","s":"","ab":"","f":"","th":4}],"links":[[0,21,0.121,"economies, access"],[0,30,0.237,"development, economy, paths"],[0,31,0.169,"remote, resilient"],[1,9,0.266,"dataset, administrative, areas"],[1,20,0.206,"measures, luminosity, activity"],[1,23,0.19,"cities"],[2,3,0.245,"sanctions, collapse, sanctions imposed"],[2,15,0.202,"sanctions, oil, argues"],[2,20,0.266,"refugee, outmigration, municipalities"],[2,21,0.176,"oil, induced, crises"],[2,28,0.172,"migration, refugee"],[3,4,0.15,"developmental, impact, political"],[3,15,0.246,"sanctions, welfare, import"],[3,24,0.151,"collapse, crisis"],[4,23,0.101,"autocratic"],[4,25,0.579,"participatory institutions, participatory, consejos comunales"],[5,14,0.18,"strategic, repression, opposition"],[5,17,0.174,"fear, opposition, regime"],[5,18,0.141,"prosecution, accountability, repression"],[5,19,0.169,"democracy, opposition, maduro"],[5,29,0.488,"machado, mar\u00eda corina, mar\u00eda"],[6,13,0.628,"refugees, matching, choices"],[7,10,0.242,"campaign, support, presidential"],[7,19,0.161,"information, regimes, presidential"],[7,26,0.208,"hugo ch\u00e1vez, hugo, ch\u00e1vez"],[10,11,0.23,"mexican, gains, export"],[10,19,0.137,"election, elections, presidential"],[11,16,0.218,"enforcement, export, enforcement close"],[11,27,0.368,"organized crime, organized, crime"],[12,16,0.481,"trade, travel, business"],[13,20,0.127,"refugee, refugee shock, shock"],[13,28,0.18,"refugee, refugee shock, shock"],[14,15,0.183,"regime, shocks, protests"],[14,17,0.192,"opposition, regime, supporters"],[14,18,0.15,"state, repression, power"],[14,22,0.216,"favoritism"],[14,23,0.2,"favoritism under autocracy"],[14,24,0.148,"crisis, redistribution"],[14,26,0.203,"hugo ch\u00e1vez, hugo, ch\u00e1vez"],[15,18,0.136,"threat, mechanism, requires"],[15,21,0.122,"oil, government, maduro"],[17,19,0.203,"opposition, model, observe"],[19,29,0.2,"Venezuela's 2024 election"],[20,28,0.501,"refugee shock, shock, refugee"],[21,24,0.2,"elites during Venezuela's economic collapse"],[27,28,0.161,"refugee"]]},{"owner":"Jose Morales-Arilla","style":"bubbles","layouts":{"wide":{"W":968,"H":446,"Ht":446,"map":[[473.5,294.2],[514.2,304.7],[356.6,248.0],[454.2,307.1],[496.0,322.0],[666.7,236.3],[603.6,81.0],[336.9,236.5],[503.4,343.5],[508.9,364.6],[390.2,75.1],[408.9,86.9],[482.3,338.0],[537.9,334.2],[517.4,327.5],[533.6,312.9],[488.1,361.5],[462.1,331.8],[523.6,349.3],[493.4,300.4],[476.0,316.0],[466.8,352.6]],"time":[[928.0,287.6],[849.7,287.6],[849.7,365.2],[800.8,287.6],[751.9,287.6],[751.9,210.0],[654.1,132.4],[605.2,365.2],[496.9,287.6],[517.9,287.6],[496.9,54.8],[517.9,54.8],[448.0,287.6],[469.0,287.6],[469.0,266.6],[448.0,266.6],[448.0,308.6],[350.1,298.1],[371.1,277.1],[350.1,277.1],[175.5,287.6],[154.5,287.6]],"ghost":[],"labels":[{"x":399.6,"y":21.2,"size":13.2,"lines":["Sanctions and","external pressure"],"w":126,"anchor":"middle"},{"x":603.6,"y":41.3,"size":12.9,"lines":["Migration and refugees"],"w":159,"anchor":"middle"},{"x":708.5,"y":233.4,"size":12.9,"lines":["Trade, geography","and development"],"w":116,"anchor":"start"},{"x":500.0,"y":416.9,"size":16.5,"lines":["Growth and","diversification policy"],"w":203,"anchor":"middle"},{"x":291.5,"y":241.9,"size":13.2,"lines":["Data and measurement"],"w":148,"anchor":"end"}],"halos":[{"x":399.6,"y":81.0,"r":36.6},{"x":603.6,"y":81.0,"r":31.8},{"x":666.7,"y":236.3,"r":31.8},{"x":500.0,"y":331.3,"r":67.0},{"x":338.1,"y":237.3,"r":36.6}],"axis":{"left":165,"right":40,"top":8,"lane":77.6,"y0":2012,"y1":2027,"names":[["Sanctions and","external pressure"],["Migration and","refugees"],["Trade, geography","and development"],["Growth and","diversification","policy"],["Data and","measurement"]],"last":2026,"gap":1.6,"ticks":[[2027,"In progress"]]}},"tall":{"W":408,"H":481,"Ht":617,"map":[[297.6,243.8],[302.9,222.3],[243.9,99.5],[295.9,201.6],[316.4,195.0],[232.1,409.6],[76.8,346.5],[232.4,79.8],[339.6,230.9],[331.8,273.4],[67.5,136.6],[86.2,148.4],[315.4,258.8],[360.8,222.8],[357.6,245.5],[344.4,209.3],[311.2,279.7],[295.2,264.9],[353.4,266.3],[318.2,236.5],[323.9,216.3],[337.6,251.9]],"time":[[293.0,592.5],[293.0,563.5],[359.0,563.5],[293.0,534.5],[293.0,505.5],[227.0,505.5],[161.0,450.5],[359.0,421.5],[282.5,366.5],[303.5,366.5],[84.5,366.5],[105.5,366.5],[282.5,316.5],[303.5,316.5],[303.5,295.5],[282.5,295.5],[282.5,337.5],[282.5,240.5],[303.5,219.5],[282.5,219.5],[303.5,112.5],[282.5,112.5]],"ghost":[],"labels":[{"x":76.8,"y":82.6,"size":13.2,"lines":["Sanctions and","external pressure"],"w":126,"anchor":"middle"},{"x":76.8,"y":393.2,"size":12.9,"lines":["Migration","and refugees"],"w":87,"anchor":"middle"},{"x":232.1,"y":456.3,"size":12.9,"lines":["Trade, geography","and development"],"w":116,"anchor":"middle"},{"x":390.2,"y":69.9,"size":16.5,"lines":["Growth and","diversification","policy"],"w":139,"anchor":"end"},{"x":233.1,"y":21.2,"size":13.2,"lines":["Data and","measurement"],"w":81,"anchor":"middle"}],"halos":[{"x":76.8,"y":142.5,"r":36.6},{"x":76.8,"y":346.5,"r":31.8},{"x":232.1,"y":409.6,"r":31.8},{"x":327.1,"y":242.9,"r":67.0},{"x":233.1,"y":81.0,"r":36.6}],"axis":{"tall":true,"left":62,"top":98,"colw":66.0,"y0":2012,"y1":2027,"names":[["Sanctions and","external pressure"],["Migration and","refugees"],["Trade, geography","and development"],["Growth and","diversification","policy"],["Data and","measurement"]],"fs":12.5,"off":[0,34,0,34,0],"years":[[2012,112.5],[2013,140.0],[2014,166.0],[2015,192.0],[2016,230.0],[2017,268.0],[2018,316.5],[2019,366.5],[2020,394.0],[2021,421.5],[2022,450.5],[2023,478.0],[2024,505.5],[2025,534.5],[2026,563.5],[2027,592.5]],"last":2026,"ticks":[[2027,"In progress"]]}}},"name":"policy","embed":1,"go":"Go to the report in the list","themes":[{"id":"sanctions","name":"Sanctions and external pressure","color":"#862e50"},{"id":"migration","name":"Migration and refugees","color":"#de7a3c"},{"id":"trade","name":"Trade, geography and development","color":"#1da09a"},{"id":"growth","name":"Growth and diversification policy","color":"#806504"},{"id":"data","name":"Data and measurement","color":"#806ed0"}],"papers":[{"id":"mexico-diversification","t":"Diversificaci\u00f3n productiva en M\u00e9xico: Comercio, inversi\u00f3n y capacidad industrial","h":"","a":[],"v":"Center for Trade Policy and Global Value Chains in North America (CEPCAN), Tec de Monterrey","y":"","w":true,"st":"progress","k":1,"co":"Alvaro Morales and Ana Ibarra","d":"2026","u":"","s":"","ab":"","f":"","th":3},{"id":"autoparts","t":"Mexico Private Country Sector Diagnostic: Sector assessment of the Mexican autoparts industry","h":"","a":[],"v":"International Finance Corporation","y":"2026","w":false,"st":"published","k":1,"d":"2026","u":"","s":"","ab":"","f":"","th":3},{"id":"salvador-nowcasting","t":"Monitoreo econ\u00f3mico de alta resoluci\u00f3n en El Salvador: Estimaci\u00f3n oportuna del crecimiento del PIB y su desagregaci\u00f3n espacial","h":"","a":[],"v":"Escuela de Gobierno y Transformaci\u00f3n P\u00fablica, Tec de Monterrey","y":"2026","w":false,"st":"published","k":1,"d":"July 2026","u":"https://egobiernoytp.tec.mx/sites/default/files/2026-07/monitoreo_economico_alta_resolucion_salvador.pdf","s":"","ab":"","f":"","th":4},{"id":"salvador-prices","t":"Niveles de precios y distorsiones de mercado: Determinantes del costo de vida en El Salvador","h":"","a":[],"v":"Escuela de Gobierno y Transformaci\u00f3n P\u00fablica, Tec de Monterrey","y":"2025","w":false,"st":"published","k":1,"d":"2025","u":"","s":"","ab":"","f":"","th":3},{"id":"salvador-complexity","t":"La Complejidad Econ\u00f3mica de El Salvador: Usando proximidades tecnol\u00f3gicas para identificar oportunidades de diversificaci\u00f3n productiva","h":"","a":[],"v":"Escuela de Gobierno y Transformaci\u00f3n P\u00fablica, Tec de Monterrey","y":"2024","w":false,"st":"published","k":1,"d":"June 2024","u":"https://egobiernoytp.tec.mx/sites/default/files/2024-07/2024-06-wp1-complejidad-economica-el-salvador_1.pdf","s":"","ab":"","f":"","th":3},{"id":"levant-energy","t":"Prosperity over Conflict: Leveraging economic interdependence for offshore energy developments in the Levant","h":"","a":[],"v":"Mosbacher Institute, Texas A&M University","y":"2024","w":false,"st":"published","k":1,"d":"May 2024","u":"https://bush.tamu.edu/wp-content/uploads/2024/05/MWP_Levant_V4_Iss2.pdf","s":"","ab":"","f":"","th":2},{"id":"colombia-roadmap","t":"Economic Integration of Venezuelan Immigrants in Colombia: A Policy Roadmap","h":"","a":[],"v":"Center for Global Development","y":"2022","w":false,"st":"published","k":1,"d":"December 2022","u":"https://www.cgdev.org/sites/default/files/economic-integration-venezuelan-immigrants-colombia-policy-roadmap-ENG.pdf","s":"","ab":"","f":"","th":1},{"id":"remote-work-brookings","t":"Remote work wanted? Analyzing online job postings during COVID-19","h":"","a":[],"v":"The Brookings Institution","y":"2021","w":false,"st":"published","k":1,"d":"August 2021","go":"Read the article","u":"https://www.brookings.edu/blog/up-front/2021/08/12/remote-work-wanted-analyzing-online-job-postings-during-covid-19/","s":"","ab":"","f":"","th":4},{"id":"growing-cities","t":"Growing cities that work for all: A capabilities-based approach to regional economic competitiveness","h":"","a":[],"v":"The Brookings Institution","y":"2019","w":false,"st":"published","k":1,"d":"May 2019","u":"https://www.brookings.edu/wp-content/uploads/2019/05/GrowingCitiesthatWorkforAll-FINALforWeb.pdf","s":"","ab":"","f":"","th":3},{"id":"us-cities-complexity","t":"Economic complexity and technological relatedness: Findings for American Cities","h":"","a":[],"v":"The Brookings Institution","y":"2019","w":false,"st":"published","k":1,"d":"May 2019","u":"https://www.brookings.edu/wp-content/uploads/2019/05/Technical-Paper.pdf","s":"","ab":"","f":"","th":3},{"id":"sanctions-2017","t":"Impact of the 2017 sanctions on Venezuela: Revisiting the evidence","h":"","a":[],"v":"The Brookings Institution","y":"2019","w":false,"st":"published","k":1,"d":"May 2019","u":"https://www.brookings.edu/research/revisiting-the-evidence-impact-of-the-2017-sanctions-on-venezuela/","s":"","ab":"","f":"","th":0},{"id":"sanctions-cause","t":"Sanctions on Venezuela: Cause or consequence of the crisis?","h":"","a":[],"v":"Prodavinci and Medium","y":"2019","w":false,"st":"published","k":1,"d":"May 2019","go":"Read the article","u":"https://medium.com/@jose.morales.arilla/sanctions-on-venezuela-cause-or-consequence-of-the-crisis-916c5b14b1fc","s":"","ab":"","f":"","th":0},{"id":"hermosillo","t":"There is a future after cars: Economic growth analysis for Hermosillo","h":"","a":[],"v":"CID Working Papers, Harvard University","y":"2018","w":false,"st":"published","k":1,"d":"October 2018","u":"https://growthlab.cid.harvard.edu/files/hermosillo_economic_analysis_cidrfwp96.pdf","s":"","ab":"","f":"","th":3},{"id":"tabasco","t":"Tabasco: Reporte de complejidad econ\u00f3mica","h":"","a":[],"v":"CID Working Papers, Harvard University","y":"2018","w":false,"st":"published","k":1,"d":"September 2018","u":"https://growthlab.cid.harvard.edu/files/growthlab/files/tabasco_complejidadeconomica_cidrfwp107.pdf","s":"","ab":"","f":"","th":3},{"id":"campeche","t":"Campeche: Reporte de complejidad econ\u00f3mica","h":"","a":[],"v":"CID Working Papers, Harvard University","y":"2018","w":false,"st":"published","k":1,"d":"September 2018","u":"https://growthlab.cid.harvard.edu/files/growthlab/files/campeche_complejidadeconomica_cidrfwp102.pdf","s":"","ab":"","f":"","th":3},{"id":"baja-california","t":"Baja California: Reporte de complejidad econ\u00f3mica","h":"","a":[],"v":"CID Working Papers, Harvard University","y":"2018","w":false,"st":"published","k":1,"d":"September 2018","u":"https://growthlab.cid.harvard.edu/files/growthlab/files/baja_complejidadeconomica_cidrfwp97.pdf","s":"","ab":"","f":"","th":3},{"id":"venezuela-diversification","t":"Diversificaci\u00f3n y desarrollo en Venezuela: \u00bfQu\u00e9 hacer si el petr\u00f3leo ya no basta?","h":"","a":[],"v":"Prodavinci","y":"2018","w":false,"st":"published","k":1,"d":"January 2018","go":"Read the article","u":"https://prodavinci.com/diversificacion-y-desarrollo-en-venezuela-que-hacer-si-el-petroleo-ya-no-basta/","s":"","ab":"","f":"","th":3},{"id":"panama-proximities","t":"Panama beyond the Canal: Using technological proximities to identify opportunities for productive diversification","h":"","a":[],"v":"CID Working Papers, Harvard University","y":"2016","w":false,"st":"published","k":1,"d":"October 2016","u":"https://growthlab.cid.harvard.edu/files/growthlab/files/panama_complexity_wp_324.pdf","s":"","ab":"","f":"","th":3},{"id":"panama-complexity","t":"Economic complexity in Panama: Assessing opportunities for productive diversification","h":"","a":[],"v":"CID Working Papers, Harvard University","y":"2016","w":false,"st":"published","k":1,"d":"October 2016","u":"https://www.hks.harvard.edu/publications/economic-complexity-panama-assessing-opportunities-productive-diversification","s":"","ab":"","f":"","th":3},{"id":"misiones-poverty","t":"Pobreza, cobertura de las Misiones y necesidad de protecci\u00f3n social para la reforma econ\u00f3mica de Venezuela","h":"","a":[],"v":"CID Working Papers, Harvard University","y":"2016","w":false,"st":"published","k":1,"d":"June 2016","u":"https://growthlab.cid.harvard.edu/files/growthlab/files/cid_rfwp74.pdf","s":"","ab":"","f":"","th":3},{"id":"oil-revenues","t":"Direct Distribution of Oil Revenues in Venezuela: A Viable Alternative?","h":"","a":[],"v":"CGD Working Papers, Harvard University","y":"2012","w":false,"st":"published","k":1,"d":"September 2012","u":"https://www.cgdev.org/sites/default/files/1426486_file_Rodriguez_et_al_Venezuela_OTC_FINAL_0.pdf","s":"","ab":"","f":"","th":3},{"id":"gasoline-subsidies","t":"Rethinking the Taboo: Gasoline Subsidies in Venezuela","h":"","a":[],"v":"Harvard Kennedy School","y":"2012","w":false,"st":"published","k":1,"d":"May 2012","u":"https://www.dropbox.com/s/za0et5ii0z9arxe/SYPA%20-%20Barrios%2C%20Morales%20%282012%29.pdf?dl=0","s":"","ab":"","f":"","th":3}],"links":[[0,4,0.807,"productiva, diversificaci\u00f3n productiva, diversificaci\u00f3n"],[0,16,0.539,"diversificaci\u00f3n"],[2,3,1.0,"salvador"],[2,4,0.435,"salvador"],[3,4,0.435,"salvador"],[4,13,0.218,"complejidad"],[4,14,0.218,"complejidad"],[4,15,0.218,"complejidad"],[4,16,0.435,"diversificaci\u00f3n"],[4,17,0.2,"technological proximities to find diversification opportunities"],[8,9,0.577,"cities"],[9,17,0.218,"technological"],[9,18,0.218,"complexity"],[10,11,1.0,"sanctions"],[12,15,0.2,"growth diagnostics for Mexican states and cities"],[13,14,1.0,"reporte complejidad, reporte, complejidad"],[13,15,1.0,"reporte complejidad, reporte, complejidad"],[14,15,1.0,"reporte complejidad, reporte, complejidad"],[17,18,0.857,"productive diversification, productive, panama"],[19,20,0.2,"social protection in Venezuela"],[20,21,0.2,"sharing Venezuela's oil wealth"]]}], CSS = "/* research-map styles. Everything sits under .rmap, so the map keeps its look on any page and leaves\n   the page alone. Adapted from research-map 1.1.0 (MIT; see LICENSE): the site's ink, navy and\n   typefaces; marks by stage and kind; the key as a row of filter buttons. Theme colors are in\n   data/research_map.yaml. */\n.rmap { --rmap-ink: #17202b; --rmap-muted: #4a5462; --rmap-title: #1d3f6e; --rmap-link: #1d3f6e;\n  --rmap-line: #dde2ea; --rmap-mat: #f4f6f9; --rmap-serif: \"Source Serif 4\", \"Source Serif Pro\", Georgia, \"Times New Roman\", serif;\n  position: relative; margin: 6px 0 12px; color: var(--rmap-ink); line-height: 1.6; }\n.rmap *, .rmap *::before, .rmap *::after { box-sizing: border-box; }\n.rmap a { color: var(--rmap-link); text-decoration: none; }\n.rmap a:hover { text-decoration: underline; }\n.rmap-wrap { position: relative; }\n.rmap-row { position: relative; display: flex; align-items: center; gap: 28px; }  /* timeline: beside */\n.rmap-row > .rmap-wrap { min-width: 0; }\n.rmap-svg { width: 100%; height: auto; display: block; overflow: visible; margin: 0 auto; }\n.rmap-key { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 18px; color: var(--rmap-muted); font-size: 13.5px; margin: 10px 0 0; padding-top: 12px; border-top: 1px solid var(--rmap-line); }\n/* the Map / Timeline switch, drawn as two joined buttons */\n.rmap-views { display: inline-flex; white-space: nowrap; }\n.rmap-views a { padding: 2px 11px; border: 1px solid #b8c0ca; color: var(--rmap-title); background: #fff; text-decoration: none; }\n.rmap-views a + a { border-left: 0; }\n.rmap-views a:first-child { border-radius: 2px 0 0 2px; }\n.rmap-views a:last-child { border-radius: 0 2px 2px 0; }\n.rmap-views a:hover { text-decoration: none; background: var(--rmap-mat); }\n.rmap-views a.rmap-on { background: var(--rmap-title); border-color: var(--rmap-title); color: #fff; }\n/* the key: one button per kind of mark, with its count; a click shows that kind only */\n.rmap-k { display: flex; flex-wrap: wrap; gap: 6px; }\n.rmap-kb { display: inline-flex; align-items: center; gap: 6px; font: inherit; color: var(--rmap-muted); background: none; border: 1px solid transparent; border-radius: 2px; padding: 2px 8px 2px 6px; cursor: pointer; }\n.rmap-kb:hover { border-color: var(--rmap-line); color: var(--rmap-ink); }\n.rmap-kb[aria-pressed=\"true\"] { border-color: var(--rmap-title); color: var(--rmap-ink); background: #fff; }\n.rmap-kb span { color: #6a7482; font-variant-numeric: tabular-nums; }\nspan.rmap-kb, span.rmap-kb:hover { cursor: default; border-color: transparent; color: var(--rmap-muted); padding-left: 0; }  /* local: a key that is not a filter */\n.rmap-g { flex: none; overflow: visible; }\n.rmap-g .rmap-shape { stroke-width: 2.4; }\n.rmap-link { stroke: #9aa9b1; stroke-opacity: 0; fill: none; transition: stroke-opacity .2s; }\n.rmap-node { cursor: pointer; transition: opacity .2s; outline: none; }\n.rmap-node .rmap-shape { stroke-width: 2.4; }\n.rmap-node .rmap-mark { transition: transform .18s ease-out; }\n.rmap-node.rmap-hot .rmap-mark { transform: scale(1.6); }\n.rmap-node:focus-visible .rmap-shape { stroke-width: 4; }\n.rmap-dash { stroke-dasharray: 3.2 2.7; }\n.rmap-hit { fill: transparent; stroke: none; }\n.rmap-label { font-size: 13.5px; font-weight: 600; fill: var(--rmap-ink); text-anchor: middle; paint-order: stroke; stroke: #fff; stroke-width: 5px; stroke-linejoin: round; transition: opacity .4s; cursor: pointer; }\n.rmap-label:hover { text-decoration: underline; text-underline-offset: 3px; }\n.rmap-halo { fill-opacity: .09; cursor: pointer; transition: fill-opacity .2s, opacity .4s; }\n.rmap-halo:hover { fill-opacity: .17; }\n.rmap-halo { stroke-opacity: 0; }\n/* layout: overlap: each circle drawn with a thin edge, so the overlaps read */\n.rmap-venn .rmap-halo { fill-opacity: .1; stroke-opacity: .35; stroke-width: 1.2; }\n.rmap-venn .rmap-halo:hover { fill-opacity: .17; }\n.rmap-halo.rmap-held, .rmap-venn .rmap-halo.rmap-held { fill-opacity: .22; }\n.rmap-svg.rmap-grabbing, .rmap-svg.rmap-grabbing * { cursor: grabbing !important; -webkit-user-select: none; user-select: none; }\n/* the year a published paper first came out (posted:), shown on the timeline while you point at it */\n.rmap-ghost { pointer-events: none; }\n.rmap-ghost path { fill: none; stroke-width: 1.8; stroke-opacity: .8; }\n.rmap-ghost circle { fill: #fff; stroke-width: 2.4; stroke-dasharray: 3 2.4; }\n.rmap-band { fill: none; stroke: #c9d0d9; stroke-opacity: .7; stroke-linecap: round; pointer-events: none; }\n.rmap-bands { transition: opacity .4s; }\n.rmap-hover { font-size: 12.5px; fill: var(--rmap-ink); paint-order: stroke; stroke: #fff; stroke-width: 4px; stroke-linejoin: round; pointer-events: none; }\n.rmap-axis { opacity: 0; transition: opacity .4s; pointer-events: none; }\n.rmap-axis line { stroke: var(--rmap-line); }\n.rmap-axis .rmap-lane { font-size: 12.5px; font-weight: 600; fill: var(--rmap-ink); text-anchor: end; dominant-baseline: middle; }\n.rmap-axis .rmap-year { font-size: 12px; fill: var(--rmap-muted); text-anchor: middle; }\n.rmap-axis .rmap-pipe { font-size: 11.5px; font-weight: 600; fill: var(--rmap-ink); }\n.rmap-axis .rmap-sep { stroke: #b8c0ca; }\n.rmap-axis .rmap-lane-top { text-anchor: middle; dominant-baseline: auto; font-size: 12.5px; }\n.rmap-axis .rmap-year-side { text-anchor: end; }\n/* pointing at a dot, or showing one theme, dims the rest */\n.rmap-svg.rmap-dim .rmap-bands { opacity: .25; }\n.rmap-svg.rmap-dim .rmap-halo { opacity: .5; }\n.rmap-svg.rmap-dim .rmap-node { opacity: .2; }\n.rmap-svg.rmap-dim .rmap-node.rmap-on { opacity: 1; }\n.rmap-svg.rmap-dim .rmap-link.rmap-on { stroke-opacity: .85; stroke: #4a5462; }\n.rmap-svg.rmap-dim .rmap-label { opacity: .35; }\n.rmap-svg.rmap-dim .rmap-label.rmap-on { opacity: 1; }\n/* the timeline hides the bubbles, bands and theme names */\n.rmap-svg.rmap-time .rmap-halos, .rmap-svg.rmap-time .rmap-bands { opacity: 0; pointer-events: none; }\n.rmap-svg.rmap-time .rmap-axis { opacity: 1; }\n.rmap-svg.rmap-time .rmap-label, .rmap-svg.rmap-time.rmap-dim .rmap-label { opacity: 0; pointer-events: none; }\n/* layout: network: each theme a solid hub with its name inside; each paper on a line from its hub, a few\n   words under its dot; a dotted line to another theme shows after a click on the paper or on a hub */\n.rmap-net .rmap-halo { fill-opacity: 1; }\n.rmap-net .rmap-halo:hover { fill-opacity: .86; }\n.rmap-net .rmap-halo.rmap-held { fill-opacity: .8; }\n.rmap-label.rmap-in { stroke: none; pointer-events: none; }\n.rmap-label.rmap-in:hover { text-decoration: none; }\n.rmap-spokes { pointer-events: none; transition: opacity .4s; }\n.rmap-spoke path { fill: none; stroke-linecap: round; transition: opacity .2s; }\n.rmap-spoke .rmap-main { stroke-width: 2.4; stroke-opacity: .55; }\n.rmap-spoke .rmap-also { stroke-width: 1.6; stroke-dasharray: 2 5; opacity: 0; }\n.rmap-spoke.rmap-open .rmap-also { opacity: 1; }\n.rmap-name { font-size: 11.5px; fill: var(--rmap-ink); text-anchor: middle; paint-order: stroke; stroke: #fff; stroke-width: 3px; stroke-linejoin: round; transition: opacity .3s; }\n.rmap-svg.rmap-dim .rmap-spoke { opacity: .15; }\n.rmap-svg.rmap-dim .rmap-spoke.rmap-on { opacity: 1; }\n.rmap-svg.rmap-dim .rmap-spoke.rmap-on .rmap-main { stroke-opacity: .9; }\n.rmap-svg.rmap-net.rmap-dim .rmap-halo { opacity: .4; }\n.rmap-svg.rmap-net.rmap-dim .rmap-halo.rmap-on { opacity: 1; }\n.rmap-svg.rmap-net.rmap-dim .rmap-label.rmap-in { opacity: 1; }\n.rmap-svg.rmap-time .rmap-spokes, .rmap-svg.rmap-time .rmap-name { opacity: 0; pointer-events: none; }\n/* where: buttons above the map; the papers set elsewhere fade, unless you point at one */\n.rmap-where { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0 0 8px; font-size: 13px; color: var(--rmap-muted); }\n.rmap-where > span { font-weight: 600; font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--rmap-title); margin-right: 4px; }\n.rmap-where button { font: inherit; color: var(--rmap-title); background: #fff; border: 1px solid #b8c0ca; border-radius: 2px; padding: 1px 9px; cursor: pointer; }\n.rmap-where button:hover { border-color: var(--rmap-title); }\n.rmap-where button[aria-pressed=\"true\"] { background: var(--rmap-title); border-color: var(--rmap-title); color: #fff; }\n.rmap-svg .rmap-node.rmap-out:not(.rmap-hot), .rmap-svg.rmap-dim .rmap-node.rmap-out.rmap-on:not(.rmap-hot) { opacity: .13; }\n.rmap-svg .rmap-spoke.rmap-out, .rmap-svg.rmap-dim .rmap-spoke.rmap-out.rmap-on { opacity: .1; }\n/* the card */\n.rmap-pop { position: absolute; z-index: 5; width: 520px; max-width: 100%; background: rgba(255,255,255,.94);\n  -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); border: 1px solid #b8c0ca; border-top: 2px solid var(--rmap-title); border-radius: 2px;\n  box-shadow: 0 10px 30px rgba(23, 32, 43, .14); padding: 18px 22px 16px; font-size: 15px; line-height: 1.55; }\n.rmap-pop[hidden] { display: none; }\n@media (hover: hover) { .rmap-pop { cursor: grab; } .rmap-pop a, .rmap-pop button { cursor: pointer; } }\n/* touch: a held finger scans or moves the map's dots and circles, and a finger drags the card, so no text\n   selection or press menu there */\n.rmap-svg, .rmap-pop { -webkit-touch-callout: none; }\n.rmap-pop { touch-action: none; }\n@media (hover: none) { .rmap-svg, .rmap-pop { -webkit-user-select: none; user-select: none; } }\n.rmap-pop.rmap-drag { cursor: grabbing; user-select: none; -webkit-user-select: none; box-shadow: 0 14px 38px rgba(23, 32, 43, .22); }\n.rmap-pop .rmap-x { position: absolute; top: 6px; right: 8px; border: 0; background: none; font-size: 24px; line-height: 1; color: var(--rmap-muted); cursor: pointer; padding: 4px; }\n.rmap-pop .rmap-head { display: grid; grid-template-columns: 180px 1fr; gap: 18px; align-items: start; padding-right: 14px; }\n.rmap-pop .rmap-head:not(:has(img)) { grid-template-columns: 1fr; }\n.rmap-pop img { width: 180px; height: 180px; object-fit: contain; background: var(--rmap-mat); border-radius: 4px; }\n.rmap-pop .rmap-tag { display: block; font-size: 12px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: var(--rmap-muted); margin-bottom: 6px; }\n.rmap-pop .rmap-tag i { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 7px; }\n.rmap-pop .rmap-t { display: block; font-family: var(--rmap-serif); font-weight: 600; font-size: 19px; color: var(--rmap-ink); line-height: 1.3; margin: 1px 0 6px; }\n.rmap-pop a.rmap-t:hover { color: var(--rmap-title); }\n.rmap-pop .rmap-au, .rmap-pop .rmap-ve { color: var(--rmap-muted); font-size: 14.5px; }\n.rmap-pop .rmap-aw { margin-top: 5px; color: var(--rmap-ink); font-size: 14px; }  /* local */\n.rmap-pop .rmap-aw::before { content: \"Award\"; margin-right: 8px; padding: 2px 5px 1px; border: 1px solid currentColor; border-radius: 2px; color: var(--rmap-title); font-size: 10.5px; font-weight: 600; letter-spacing: 0.09em; text-transform: uppercase; }\n.rmap-pop .rmap-s { margin: 12px 0 0; }\n.rmap-pop .rmap-ab { margin: 12px 0 0; color: var(--rmap-muted); font-size: 14.5px; }\n.rmap-pop .rmap-go { display: flex; flex-wrap: wrap; gap: 4px 18px; margin: 12px 0 0; font-size: 14px; }\n.rmap-pop .rmap-go a { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: .2em; text-decoration-color: rgba(29, 63, 110, .32); }\n.rmap-pop .rmap-go a:hover { text-decoration-color: currentColor; }\n.rmap-pop .rmap-go .rmap-main-link { font-weight: 600; }\n/* local: in a page's own map the card is short (no abstract), so it is narrower and covers less of the map;\n   its one action is to go to the work in the page's list */\n.rmap-pop.rmap-pop-short { width: 380px; padding: 16px 18px 16px; }\n.rmap-pop .rmap-goto { font: inherit; font-weight: 600; color: var(--rmap-title); background: #fff; border: 1px solid var(--rmap-title); border-radius: 2px; padding: 8px 14px; cursor: pointer; }\n.rmap-pop .rmap-goto:hover, .rmap-pop .rmap-goto:active { background: var(--rmap-title); color: #fff; }\n@media (prefers-reduced-motion: reduce) { .rmap-node .rmap-mark { transition: none; } }\n/* narrow screens: a smaller card, the picture above the text */\n@media (max-width: 640px) {\n  .rmap-pop { padding: 14px 16px 12px; font-size: 14px; line-height: 1.5; }\n  .rmap-pop .rmap-head { grid-template-columns: 1fr; }\n  .rmap-pop img { width: 100%; height: 140px; }\n  .rmap-pop .rmap-t { font-size: 17px; }\n  .rmap-key { font-size: 13px; }\n}\n";
  if (!ALL) return;
  var script = document.currentScript;
  // images sit next to this file, wherever the page that shows the map is
  var here = script && script.src ? script.src.replace(/[^\/]*([?#].*)?$/, "") : "";
  // local: one file can carry several maps; a map with a name is drawn only in a box that asks for it,
  // <div data-research-map="name"> (the lines below, down to the closing of this loop, are one map)
  (ALL.length === undefined ? [ALL] : ALL).forEach(function (D) {

  // the map goes into the first empty <div data-research-map></div> on the page; without one, where
  // this script sits in the page, or at the end of the page if the script sits in <head>
  var draw = function (box) {
    box.dataset.rmapDone = "1";
    box.classList.add("rmap");
    if (!document.getElementById("rmap-style")) {
      var st = document.createElement("style");
      st.id = "rmap-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }

    var T = D.themes, R = 8, NS = "http://www.w3.org/2000/svg", cur = {};
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var safeUrl = function (u) {  // only web, mail and same-site addresses
      if (!u) return "";
      try { var p = new URL(u, location.href).protocol; } catch (e) { return ""; }
      return p === "http:" || p === "https:" || p === "mailto:" ? u : "";
    };
    var el = function (tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    };
    var short = function (t) { return t.split(/[:?]/)[0]; };
    // local: the mark of a work. c: its theme's color
    var glyph = function (g, f, c) {
      var hollow = f.st === "rr" || f.st === "working" || f.st === "progress";
      var a = { class: "rmap-shape" + (f.st === "progress" ? " rmap-dash" : ""), style: "fill:" + (hollow ? "#fff" : c) + ";stroke:" + c };  // inline, so the host page's CSS cannot recolor it
      if (f.k) { a.x = -7; a.y = -7; a.width = 14; a.height = 14; a.rx = 2.2; el("rect", a, g); }
      else { a.r = R; el("circle", a, g); }
      if (f.st === "rr") el("circle", { r: 3.4, style: "fill:" + c + ";stroke:none" }, g);
    };
    // local: the five kinds of mark, in the order of the key
    var KINDS = [["pub", "Published", { st: "published" }], ["rr", "Revise and resubmit", { st: "rr" }], ["wp", "Working paper", { st: "working" }],
                 ["wip", "In progress", { st: "progress" }], ["pol", "Policy report", { st: "published", k: 1 }], ["pold", "Draft report", { st: "progress", k: 1 }]];
    var kindOf = function (f) { return f.k ? (f.st === "progress" ? "pold" : "pol") : f.st === "rr" ? "rr" : f.st === "working" ? "wp" : f.st === "progress" ? "wip" : "pub"; };
    // local: tell the page; true when the page took the event over
    var emit = function (name, detail) {
      var e;
      try { e = new CustomEvent(name, { detail: detail, bubbles: true, cancelable: true }); } catch (x) { return false; }
      return !box.dispatchEvent(e);
    };
    var themeIndex = function (id) { for (var k = 0; k < T.length; k++) if (T[k].id === id) return k; return null; };
    // touch screens: a dot is smaller than a fingertip, so a tap opens the nearest dot within reach, and
    // the fake hover a browser sends after a tap is ignored
    var lastTouch = 0, touchy = navigator.maxTouchPoints > 0;
    document.addEventListener("touchstart", function () { lastTouch = Date.now(); }, { passive: true, capture: true });
    var fromTouch = function () { return Date.now() - lastTouch < 900; };
    // a finger held still for a moment, then slid: the page does not scroll, and the slide drives
    // start/move/end. A finger that moves first scrolls the page as usual.
    var hold = function (elm, ok, start, move, end) {
      elm.addEventListener("touchstart", function (e) {
        if (e.touches.length !== 1 || !ok(e)) return;
        var last = e.touches[0], x0 = last.clientX, y0 = last.clientY, on = false;
        var timer = setTimeout(function () { on = true; start(last); }, 250);
        var tm = function (m) {
          last = m.touches[0];
          if (on) { m.preventDefault(); move(last); }
          else if (Math.abs(last.clientX - x0) + Math.abs(last.clientY - y0) > 10) stop();
        };
        var stop = function () {
          clearTimeout(timer);
          elm.removeEventListener("touchmove", tm); window.removeEventListener("touchend", stop); window.removeEventListener("touchcancel", stop);
          if (!on) return;
          on = false; end();
          // the tap a browser may send when the finger lifts must not open or close a card
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 500);
        };
        elm.addEventListener("touchmove", tm, { passive: false });
        window.addEventListener("touchend", stop); window.addEventListener("touchcancel", stop);
      }, { passive: true });
    };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur.esc) cur.esc(); });
    document.addEventListener("click", function (e) { if (cur.outside && !box.contains(e.target)) cur.outside(); });

    // where: buttons above the map; one place at a time, and the papers set elsewhere fade
    var place1 = "", MANY = "\u0000many";
    var inPlace = function (f) { var w = f.wh || []; return !place1 || (place1 === MANY ? w.length > 1 : w.indexOf(place1) >= 0); };
    // local: the key under the map is a second filter (one kind of mark at a time); a work shows when it
    // passes both
    var kind1 = "", refresh = [];
    var shown = function (f) { return inPlace(f) && (!kind1 || kindOf(f) === kind1); };
    var keyBar = function (host, panes) {
      var chips = [];
      var apply = function () {
        if (!D.embed) chips.forEach(function (c) { c.b.setAttribute("aria-pressed", c.v === kind1); });
        refresh.forEach(function (fn) { fn(); });
      };
      KINDS.forEach(function (k) {
        var n = D.papers.filter(function (f) { return kindOf(f) === k[0]; }).length;
        if (!n) return;
        var b = document.createElement(D.embed ? "span" : "button");  // local: embedded, the key only explains the marks
        b.className = "rmap-kb";
        if (!D.embed) { b.type = "button"; b.title = "Show only: " + k[1].toLowerCase(); }
        var g = el("svg", { class: "rmap-g", viewBox: "-11 -11 22 22", width: 15, height: 15, "aria-hidden": "true" }, b);
        glyph(g, k[2], "#4a5462");
        b.appendChild(document.createTextNode(k[1] + " "));
        b.appendChild(document.createElement("span")).textContent = n;
        if (!D.embed) b.addEventListener("click", function (e) { e.stopPropagation(); kind1 = kind1 === k[0] ? "" : k[0]; apply(); });
        host.appendChild(b); chips.push({ b: b, v: k[0] });
      });
      refresh = [function () { panes.forEach(function (q) { q.where(shown); }); }];
      apply();
    };
    var whereBar = function (panes) {
      var bar = document.createElement("p"), chips = [];
      bar.className = "rmap-where";
      bar.appendChild(document.createElement("span")).textContent = "Where:";
      var apply = function () {
        chips.forEach(function (c) { c.b.setAttribute("aria-pressed", c.v === place1); });
        refresh.forEach(function (fn) { fn(); });
      };
      var add = function (name, v) {
        var was = place1; place1 = v;
        var n = D.papers.filter(inPlace).length;
        place1 = was;
        if (v === MANY && !n) return;
        var b = document.createElement("button");
        b.type = "button"; b.textContent = name + " " + n;
        b.addEventListener("click", function (e) { e.stopPropagation(); place1 = place1 === v ? "" : v; apply(); });
        bar.appendChild(b); chips.push({ b: b, v: v });
      };
      add("All", "");
      D.where.forEach(function (w) { add(w, w); });
      add("Several places", MANY);
      apply();
      return bar;
    };

    var render = function (mode) {
      var beside = mode === "beside", B = D.layouts[mode], panes = [];
      box.innerHTML = '<div class="' + (beside ? "rmap-row" : "rmap-wrap") + '"></div>' +
        '<p class="rmap-key"><span class="rmap-k"></span>' +
        (beside ? "" : '<span class="rmap-views"><a href="#" data-mv="map" class="rmap-on">Map</a><a href="#" data-mv="time">Timeline</a></span>') + "</p>";
      var host = box.firstChild;
      if (beside) {
        // the map and the timeline side by side, each pane as wide as its drawing, so both share one scale
        ["map", "time"].forEach(function (v) {
          var w = document.createElement("div");
          w.className = "rmap-wrap";
          w.style.flex = B[v].W + " 1 0";
          host.appendChild(w);
          panes.push(pane(w, host, B[v], v, panes));
        });
      } else panes.push(pane(host, host, B, "both", panes));
      keyBar(box.querySelector(".rmap-k"), panes);
      if (D.where) box.insertBefore(whereBar(panes), host);
      cur.esc = function () { panes.forEach(function (q) { q.esc(); }); };
      cur.outside = function () { panes.forEach(function (q) { q.outside(); }); };
      // local: the page's handles on this drawing
      box.rmapTheme = function (id) { var k = id === null || id === undefined || id === "" ? null : themeIndex(id); panes.forEach(function (q) { q.peerTheme(k); }); };
      box.rmapPoint = function (key) {
        var i = -1;
        D.papers.forEach(function (f, j) { if (f.id === key) i = j; });
        panes.forEach(function (q) { q.point(i >= 0 ? i : null); });
      };
      emit("rmap:ready", {});
    };

    // one drawing: view "both" (the map, which switches to the timeline), "map" or "time". The card goes
    // in popHost, so a card opened on the timeline may reach over the map beside it. A pane tells the
    // other panes what the reader points at, opens or filters, and they show the same paper or theme.
    var pane = function (wrap, popHost, L, view, panes) {
      var W = L.W, H = L.H, Ht = L.Ht || L.H, M = L.map || L.time, TM = L.time || L.map, api = {};
      var others = function (fn) { panes.forEach(function (q) { if (q !== api) fn(q); }); };

      var venn = D.style === "overlap", net = D.style === "network" && !!L.halos;
      var count = T.map(function () { return 0; });
      var P = D.papers.map(function (f) {
        var ts = f.ts || [f.th];  // every theme the paper is in; f.th, its home theme, sets its color
        ts.forEach(function (k) { count[k]++; });
        return { f: f, theme: f.th, ts: ts, nb: {} };
      });
      P.forEach(function (p, i) { p.m = M[i]; p.tm = TM[i]; var at = view === "time" ? p.tm : p.m; p.x = at[0]; p.y = at[1]; });

      wrap.innerHTML = '<svg class="rmap-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' +
        (view === "time" ? "Timeline" : "Map") + " of " + P.length + ' works, grouped by theme"></svg>';
      var svg = wrap.querySelector("svg"), pop = document.createElement("div");
      pop.className = "rmap-pop" + (D.embed ? " rmap-pop-short" : ""); pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Paper details"); pop.hidden = true;
      popHost.appendChild(pop);
      if (view === "time") svg.classList.add("rmap-time");
      svg.style.maxWidth = Math.round(W * 1.3) + "px";  // a small map is not blown up past 1.3 times its size
      if (venn) svg.classList.add("rmap-venn");
      if (net) svg.classList.add("rmap-net");

      var byLine = function (f) {
        return f.a.map(function (a) { return a === D.owner ? "<b>" + esc(a) + "</b>" : esc(a); }).join(", ");
      };
      var yearOf = function (f) { return f.y && f.v.toLowerCase().indexOf(String(f.y).toLowerCase()) < 0 ? (f.v ? ", " : "") + esc(f.y) : ""; };

      // timeline scaffolding. Wide: a lane per theme (names in the left margin), years along the bottom.
      // Tall: a column per theme (names on top), years down the left side.
      var A = L.axis || {}, span = Math.max(A.y1 - A.y0, 1), every = span > 12 ? 2 : 1;
      var axis = el("g", { class: "rmap-axis" }, svg);
      if (!L.axis) {  // a map-only pane has no timeline
      } else if (A.tall) {
        T.forEach(function (t, i) {
          if (i) el("line", { x1: A.left + i * A.colw, x2: A.left + i * A.colw, y1: 4, y2: Ht - 4 }, axis);
          var e = el("text", { x: A.left + (i + .5) * A.colw, y: 16 + A.off[i], style: "font-size:" + A.fs + "px", class: "rmap-lane rmap-lane-top" }, axis);
          A.names[i].forEach(function (s, j) { el("tspan", { x: A.left + (i + .5) * A.colw, dy: j ? Math.round(A.fs * 1.2) : 0 }, e).textContent = s; });
        });
        el("line", { x1: 4, x2: W - 4, y1: A.top - 6, y2: A.top - 6 }, axis);
        // local: the rows after the last year are the pipeline's, named instead of numbered
        var lastT = A.last === undefined ? A.y1 : Math.min(A.last, A.y1), tk = {};
        (A.ticks || []).forEach(function (t) { tk[t[0]] = t[1]; });
        A.years.forEach(function (yy) {
          if (tk[yy[0]]) {
            var ws = String(tk[yy[0]]).split(" "), e = el("text", { x: A.left - 8, y: yy[1] + 4 - (ws.length - 1) * 6, class: "rmap-year rmap-year-side rmap-pipe" }, axis);
            ws.forEach(function (w, j) { el("tspan", { x: A.left - 8, dy: j ? 12 : 0 }, e).textContent = w; });
          } else if (yy[0] === lastT || (yy[0] - A.y0) % every === 0 && lastT - yy[0] >= every) el("text", { x: A.left - 8, y: yy[1] + 4, class: "rmap-year rmap-year-side" }, axis).textContent = yy[0];
        });
        if (A.ticks && A.ticks.length) A.years.forEach(function (yy, j) {
          if (yy[0] === lastT && A.years[j + 1]) el("line", { x1: 4, x2: W - 4, y1: (yy[1] + A.years[j + 1][1]) / 2, y2: (yy[1] + A.years[j + 1][1]) / 2, class: "rmap-sep" }, axis);
        });
      } else {
        // local: after the last year, the pipeline's columns (A.ticks), each A.gap years wide and named
        var last = A.last === undefined ? A.y1 : Math.min(A.last, A.y1);
        var units = function (y) { var l = Math.min(last, y); return l - A.y0 + (A.gap || 1) * (y - l); }, total = Math.max(units(A.y1), 1);
        if ((W - A.left - A.right) / total < 34) every = 2;  // a label on every other year when years sit close
        var xOf = function (y) { return A.y1 > A.y0 ? A.left + units(y) / total * (W - A.left - A.right) : (A.left + W - A.right) / 2; };
        T.forEach(function (t, i) {
          el("line", { x1: 8, x2: W - 8, y1: A.top + i * A.lane, y2: A.top + i * A.lane }, axis);
          var nm = (A.names && A.names[i]) || [t.name];  // local: a long name on two lines
          var e = el("text", { x: A.left - 30, y: A.top + (i + .5) * A.lane + 8 - (nm.length - 1) * 7.5, class: "rmap-lane" }, axis);
          nm.forEach(function (w, j) { el("tspan", { x: A.left - 30, dy: j ? 15 : 0 }, e).textContent = w; });
        });
        el("line", { x1: 8, x2: W - 8, y1: A.top + T.length * A.lane, y2: A.top + T.length * A.lane }, axis);
        for (var y = A.y0; y <= last; y++) if (y === last || (y - A.y0) % every === 0 && last - y >= every) el("text", { x: xOf(y), y: Ht - 18, class: "rmap-year" }, axis).textContent = y;
        (A.ticks || []).forEach(function (tk) {
          var e = el("text", { x: xOf(tk[0]), y: Ht - 18, class: "rmap-year rmap-pipe" }, axis);
          String(tk[1]).split(" ").forEach(function (w, j) { el("tspan", { x: xOf(tk[0]), dy: j ? 13 : 0 }, e).textContent = w; });
        });
        if (A.ticks && A.ticks.length) {
          var xs = (xOf(last) + xOf(last + 1)) / 2 - 6;
          el("line", { x1: xs, x2: xs, y1: A.top, y2: A.top + T.length * A.lane, class: "rmap-sep" }, axis);
        }
      }

      var spokeG = el("g", { class: "rmap-spokes" }, svg);
      var haloG = el("g", { class: "rmap-halos" }, svg), bandG = el("g", { class: "rmap-bands" }, svg);
      var linkG = el("g", {}, svg), labelG = el("g", {}, svg), ghostG = el("g", { class: "rmap-ghost" }, svg);
      var nodeG = el("g", {}, svg), hoverG = el("g", {}, svg);

      var tapNearest = function (ev) {
        var m = svg.getScreenCTM(); if (!m) return false;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        var best = -1, bd = (R * 3.2) * (R * 3.2);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        if (best < 0) return false;
        if (D.embed && pinned !== best) { openPop(best); return true; }  // local: a tap first says which work this is
        if (emit("rmap:select", { key: P[best].f.id, title: P[best].f.t })) { if (pinned !== null) closePop(); return true; }  // local
        if (pinned === best) closePop(); else openPop(best);
        return true;
      };

      // a click on a bubble or a theme name shows only that theme; a second click shows all again
      var themeOn = null, held = null;  // held: a paper whose card is open in the other pane
      var themeBack = null;  // local: the theme that was on when a card opened over it; it returns when the card closes
      var setTheme = function (k) {
        if (pinned !== null) { pinned = null; pop.hidden = true; moved = null; }
        held = null; themeBack = null;
        themeOn = k;
        svg.classList.toggle("rmap-dim", k !== null);
        P.forEach(function (p) { p.g.classList.toggle("rmap-on", p.ts.indexOf(k) >= 0); });
        labels.forEach(function (e, j) { e.classList.toggle("rmap-on", j === k); });
        sync();
      };
      var showTheme = function (k) {
        closePop();
        var to = themeOn === k ? null : k;
        setTheme(to);
        others(function (q) { q.peerTheme(to); });
        emit("rmap:theme", { theme: to === null ? null : T[to].id });  // local
      };
      var haloEl = [];
      (L.halos || []).forEach(function (h, k) {
        var c = haloEl[k] = el("circle", { class: "rmap-halo", cx: h.x, cy: h.y, r: h.r, style: "fill:" + T[k].color + ";stroke:" + T[k].color }, haloG);
        el("title", {}, c).textContent = T[k].name + ": " + count[k] + (count[k] === 1 ? " work" : " works");
        c.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (touchy && fromTouch() && tapNearest(ev)) return;
          showTheme(k);
        });
      });
      // one soft band per pair of linked themes, thicker for more links; paper-to-paper lines show only for
      // the paper you point at
      var pair = {};
      if (!venn && !net && L.halos) D.links.forEach(function (l) {  // overlapping circles and hubs need no bands
        var a = P[l[0]], b = P[l[1]];
        if (a.theme === b.theme) return;
        var k = Math.min(a.theme, b.theme) + "-" + Math.max(a.theme, b.theme);
        pair[k] = (pair[k] || 0) + 1;
      });
      // the halos as drawn: a finger may move one for a moment (below)
      var H0 = (L.halos || []).map(function (h) { return { x: h.x, y: h.y, r: h.r }; });
      var bandPath = function (a, b) {
        var h1 = H0[a], h2 = H0[b];
        var dx = h2.x - h1.x, dy = h2.y - h1.y, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
        var x1 = h1.x + ux * h1.r, y1 = h1.y + uy * h1.r, x2 = h2.x - ux * h2.r, y2 = h2.y - uy * h2.r;
        var bend = 0.12 * (d - h1.r - h2.r), cx = (x1 + x2) / 2 - uy * bend, cy = (y1 + y2) / 2 + ux * bend;
        return "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2;
      };
      var bands = Object.keys(pair).map(function (k) {
        var ab = k.split("-").map(Number);
        return { a: ab[0], b: ab[1], e: el("path", { class: "rmap-band", d: bandPath(ab[0], ab[1]), "stroke-width": Math.min(1 + 1.1 * pair[k], 14) }, bandG) };
      });
      var labels = !L.labels ? [] : T.map(function (t, k) {
        var lb = L.labels[k], lines = lb.lines || [t.name], size = lb.size || 13.5, an = lb.anchor || "middle";
        var wd = Math.max.apply(null, lines.map(function (s) { return s.length; })) * size * 0.56;
        var lo = an === "start" ? 6 : an === "end" ? wd + 6 : wd / 2 + 6, hi = an === "start" ? W - wd - 6 : an === "end" ? W - 6 : W - wd / 2 - 6;
        var x = Math.min(Math.max(lb.x, lo), hi);
        // layout: network: the name sits inside its hub, in white
        var e = el("text", { class: "rmap-label" + (lb.inside ? " rmap-in" : ""), x: x, y: lb.y }, labelG);  // local: names in the text color; the bubble carries the theme's color
        if (lb.inside) e.style.fill = "#fff";
        e.style.fontSize = size + "px";
        e.style.textAnchor = an;
        lines.forEach(function (s, i) { el("tspan", { x: x, dy: i ? size * 1.15 : 0 }, e).textContent = s; });
        e.addEventListener("click", function (ev) { ev.stopPropagation(); showTheme(k); });
        return e;
      });

      // layout: network: a line from each paper to its hub, and a dotted one to every other theme it is
      // in (shown after a click on the paper or on a hub). The lines follow dots and hubs as they move.
      var hubOff = T.map(function () { return [0, 0]; });  // a hub moved by a finger or the mouse
      var spokes = !net ? [] : P.map(function (p) {
        var g = el("g", { class: "rmap-spoke" }, spokeG);
        return { g: g, to: [p.theme].concat(p.ts.filter(function (k) { return k !== p.theme; })).map(function (k, m) {
          return { k: k, e: el("path", { class: m ? "rmap-also" : "rmap-main", style: "stroke:" + T[k].color }, g) };
        }) };
      });
      var drawSpokes = function () {
        spokes.forEach(function (s, i) {
          var p = P[i], x = p.x + p.dx, y = p.y + p.dy;
          s.to.forEach(function (o, m) {
            var h = H0[o.k], hx = h.x + hubOff[o.k][0], hy = h.y + hubOff[o.k][1];
            var dx = x - hx, dy = y - hy, d = Math.sqrt(dx * dx + dy * dy) || 1, d1 = "";
            if (d > h.r) {  // from the hub's edge, with a slight bend
              var sx = hx + dx / d * h.r, sy = hy + dy / d * h.r, bend = m ? 0.1 : 0.06;
              d1 = "M" + sx.toFixed(1) + "," + sy.toFixed(1) + " Q" + ((sx + x) / 2 - (y - sy) * bend).toFixed(1) + "," + ((sy + y) / 2 + (x - sx) * bend).toFixed(1) + " " + x.toFixed(1) + "," + y.toFixed(1);
            }
            o.e.setAttribute("d", d1);
          });
        });
      };
      // which lines and hubs stay lit: those of the lit papers; the dotted lines only for a paper whose
      // card is open, or for the papers of a hub that was clicked
      var lit = null;
      var sync = function () {
        if (!net) return;
        var on = {};
        if (themeOn !== null) P.forEach(function (p) { if (p.ts.indexOf(themeOn) >= 0) p.ts.forEach(function (k) { on[k] = 1; }); });
        else if (lit !== null) (pinned === lit || held === lit ? P[lit].ts : [P[lit].theme]).forEach(function (k) { on[k] = 1; });
        spokes.forEach(function (s, i) {
          s.g.classList.toggle("rmap-on", P[i].g.classList.contains("rmap-on"));
          s.g.classList.toggle("rmap-open", pinned === i || held === i || themeOn !== null && P[i].ts.indexOf(themeOn) >= 0);
        });
        haloEl.forEach(function (c, k) { c.classList.toggle("rmap-on", !!on[k]); labels[k].classList.toggle("rmap-on", !!on[k]); });
      };

      var pinned = null, links = [];
      P.forEach(function (p, i) {
        var c = T[p.theme].color;
        var g = el("g", { class: "rmap-node", transform: "translate(" + p.x + "," + p.y + ")", tabindex: 0, role: "button",
                          "data-key": p.f.id, "aria-label": p.f.t + (p.f.y ? " (" + p.f.y + ")" : "") }, nodeG);  // local: data-key
        el("circle", { class: "rmap-hit", r: R + 4 }, g);  // local: a target larger than the mark
        glyph(el("g", { class: "rmap-mark" }, g), p.f, c);
        if (net && p.f.n) el("text", { class: "rmap-name", y: R + 13 }, g).textContent = p.f.n;  // a few words under the dot
        // hover: the title at once; the card only on a click or tap
        g.addEventListener("mouseenter", function () { if (!fromTouch() && !grip) enter(i); });
        g.addEventListener("mouseleave", function () { if (!fromTouch() && !grip) leave(); });
        // local: inside a page that lists the works, a mouse click sends "rmap:select" at once (the title shows
        // on hover); a finger has no hover, so the first tap opens the card and the second, or the card's
        // button, sends it
        var toggle = function (tap) {
          if (D.embed && tap && pinned !== i) { openPop(i); return; }
          if (emit("rmap:select", { key: p.f.id, title: p.f.t })) { if (pinned !== null) closePop(); return; }
          if (pinned === i) closePop(); else openPop(i);
        };
        g.addEventListener("click", function (ev) { ev.stopPropagation(); toggle(touchy && fromTouch()); });
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(false); } });
        // local: a mark reached with the keyboard shows its title, as one under the mouse does
        var keyed = false;
        g.addEventListener("focus", function () {
          try { keyed = g.matches(":focus-visible"); } catch (x) { keyed = false; }
          if (keyed && !grip) enter(i);
        });
        g.addEventListener("blur", function () { if (keyed) { keyed = false; leave(); } });
        p.g = g;
      });
      // touch: hold a finger on the map for a moment, then slide it; the paper nearest the finger shows as
      // if pointed at (its title and links), and lifting the finger clears it
      var touched = null;
      var nearest = function (t) {
        var m = svg.getScreenCTM(); if (!m) return null;
        var pt = new DOMPoint(t.clientX, t.clientY).matrixTransform(m.inverse()), best = null, bd = (R * 4) * (R * 4);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        return best;
      };
      var scrub = function (t) {
        var i = nearest(t);
        if (i === touched) return;
        if (touched !== null) leave();
        touched = i;
        if (i !== null) enter(i);
      };
      // on the map (not the timeline), a held finger on a dot picks it up and moves it, its title and links
      // showing; on a theme circle's empty space it moves the circle with its papers and name. Both glide back
      // home when the finger lifts. Elsewhere the finger scans, as above.
      var grip = null;
      var toMap = function (t) { var m = svg.getScreenCTM(); return m ? new DOMPoint(t.clientX, t.clientY).matrixTransform(m.inverse()) : null; };
      var showTheme1 = function (k, ox, oy) {  // draw circle k, its name and its bands moved by (ox, oy)
        var h = H0[k];
        haloEl[k].setAttribute("cx", h.x + ox); haloEl[k].setAttribute("cy", h.y + oy);
        if (labels[k]) labels[k].setAttribute("transform", "translate(" + ox + "," + oy + ")");
        H0[k] = { x: h.x + ox, y: h.y + oy, r: h.r };
        bands.forEach(function (b) { if (b.a === k || b.b === k) b.e.setAttribute("d", bandPath(b.a, b.b)); });
        H0[k] = h;
        if (net) { hubOff[k] = [ox, oy]; drawSpokes(); }
      };
      var circleHome = function (g) {
        var k = g.theme, ox = g.mx, oy = g.my;
        P.forEach(function (q) { if (q.theme === k) { q.x -= ox; q.y -= oy; q.dx += ox; q.dy += oy; } });
        kick();
        var step = function () {
          ox *= 0.86; oy *= 0.86;
          if (Math.abs(ox) + Math.abs(oy) < 0.3) ox = oy = 0;
          showTheme1(k, ox, oy);
          if (ox || oy) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      var gripStart = function (t, mouse) {  // mouse: no scan when the press is not on a dot or circle
        var pt = toMap(t); if (!pt) return;
        grip = null;
        if (!svg.classList.contains("rmap-time")) {
          var i = null, bd = (R * 2.4) * (R * 2.4);
          P.forEach(function (q, j) { var dx = q.x + q.dx - pt.x, dy = q.y + q.dy - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; i = j; } });
          if (i !== null) {
            grip = { dot: i, ox: P[i].x - pt.x, oy: P[i].y - pt.y, hx: P[i].x, hy: P[i].y };
            enter(i);
            return;
          }
          for (var k = H0.length - 1; k >= 0; k--) {
            var h = H0[k];
            if ((h.x - pt.x) * (h.x - pt.x) + (h.y - pt.y) * (h.y - pt.y) < h.r * h.r) {
              grip = { theme: k, px: pt.x, py: pt.y, mx: 0, my: 0 };
              haloEl[k].classList.add("rmap-held");
              return;
            }
          }
        }
        if (!mouse) scrub(t);
      };
      var gripMove = function (t) {
        if (!grip) return scrub(t);
        var pt = toMap(t); if (!pt) return;
        if (grip.dot !== undefined) {
          var q = P[grip.dot];
          q.x = Math.max(R, Math.min(W - R, pt.x + grip.ox)); q.y = Math.max(R, Math.min(H - R, pt.y + grip.oy));
          nudge(grip.dot); hoverLabel(q); place();
        } else {
          var k = grip.theme, h = H0[k];
          var mx = Math.max(h.r - h.x, Math.min(W - h.r - h.x, grip.mx + pt.x - grip.px)), my = Math.max(h.r - h.y, Math.min(H - h.r - h.y, grip.my + pt.y - grip.py));
          var dx = mx - grip.mx, dy = my - grip.my;
          grip.mx = mx; grip.my = my; grip.px = pt.x; grip.py = pt.y;
          showTheme1(k, mx, my);
          P.forEach(function (q) { if (q.theme === k) { q.x += dx; q.y += dy; } });
          place();
        }
      };
      var gripEnd = function () {
        if (grip) {
          if (grip.theme !== undefined) { haloEl[grip.theme].classList.remove("rmap-held"); circleHome(grip); }
          else {
            var q = P[grip.dot];
            q.dx += q.x - grip.hx; q.dy += q.y - grip.hy; q.x = grip.hx; q.y = grip.hy;
            leave();
          }
          grip = null;
          return;
        }
        if (touched !== null) leave();
        touched = null;
      };
      hold(svg, function () { return true; }, gripStart, gripMove, gripEnd);
      // the mouse drags a dot or a circle too: press on it and move; a short wobble is still a click, and
      // what was moved glides back when the button is let go
      svg.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch" || e.button !== 0) return;
        var x0 = e.clientX, y0 = e.clientY, on = false;
        var off = function () { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
        var move = function (m) {
          if (!on) {
            var dx = m.clientX - x0, dy = m.clientY - y0;
            if (dx * dx + dy * dy < 16) return;
            gripStart({ clientX: x0, clientY: y0 }, true);
            if (!grip) { off(); return; }
            on = true; svg.classList.add("rmap-grabbing");
            var sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges();
          }
          m.preventDefault();
          gripMove(m);
        };
        var up = function () {
          off();
          if (!on) return;
          svg.classList.remove("rmap-grabbing");
          gripEnd();
          // the click that ends a drag must not open a card or a theme
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); window.removeEventListener("click", eat, true); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 0);
        };
        window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
      });
      svg.addEventListener("click", function (ev) {
        if (touchy && fromTouch() && tapNearest(ev)) return;
        if (pinned !== null) closePop();
        else if (held !== null) others(function (q) { q.closePop(); });
        else if (themeOn !== null) showTheme(themeOn);
      });

      D.links.forEach(function (l) {
        var a = l[0], b = l[1];
        var e = el("line", { class: "rmap-link", "stroke-width": 0.6 + 5 * l[2] }, linkG);
        P[a].nb[b] = l[3]; P[b].nb[a] = l[3];
        links.push({ a: a, b: b, e: e });
      });
      var place = function () {
        P.forEach(function (p) { p.g.setAttribute("transform", "translate(" + (p.x + p.dx) + "," + (p.y + p.dy) + ")"); });
        links.forEach(function (l) {
          var a = P[l.a], b = P[l.b];
          l.e.setAttribute("x1", a.x + a.dx); l.e.setAttribute("y1", a.y + a.dy);
          l.e.setAttribute("x2", b.x + b.dx); l.e.setAttribute("y2", b.y + b.dy);
        });
        if (net) drawSpokes();
      };

      // the dots drift a little away from the pointer as it moves through them; a hovered dot grows and its
      // neighbours step aside; all settle back when the pointer leaves
      var GROW = 1.6, PUSH = 9, REACH = 46, DRIFT = 5, FIELD = 60, hot = null;
      var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      P.forEach(function (p) { p.dx = p.dy = p.tx = p.ty = 0; });
      var easing = false;
      var ease = function () {
        var moving = false;
        P.forEach(function (p) {
          p.dx += (p.tx - p.dx) * 0.14; p.dy += (p.ty - p.dy) * 0.14;
          if (Math.abs(p.tx - p.dx) > 0.05 || Math.abs(p.ty - p.dy) > 0.05) moving = true; else { p.dx = p.tx; p.dy = p.ty; }
        });
        place();
        easing = moving;
        if (moving) requestAnimationFrame(ease);
      };
      var kick = function () { if (!easing) { easing = true; requestAnimationFrame(ease); } };
      // a dot drifts away from the pointer, most at a third of FIELD and not at all right under it, so a dot
      // never slips away from the pointer that reaches for it
      var drift = function (mx, my) {
        if (still || hot !== null) return;
        P.forEach(function (q) {
          q.tx = q.ty = 0;
          if (mx === null) return;
          var ex = q.x - mx, ey = q.y - my, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= FIELD) return;
          var u = d / FIELD, f = DRIFT * 6.75 * u * (1 - u) * (1 - u);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };
      svg.addEventListener("mousemove", function (ev) {
        if (grip) return;  // a dragged dot or circle: no drift
        var m = svg.getScreenCTM();
        if (!m) return;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        drift(pt.x, pt.y);
      });
      svg.addEventListener("mouseleave", function () { drift(null, null); });
      var nudge = function (i) {
        hot = i;
        P.forEach(function (q, j) {
          q.g.classList.toggle("rmap-hot", j === i);
          q.tx = q.ty = 0;
          if (i === null || j === i || still) return;
          var ex = q.x - P[i].x, ey = q.y - P[i].y, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= REACH) return;
          var f = PUSH * (1 - d / REACH) * (1 - d / REACH) + (d < R * GROW + R ? R * GROW + R + 2 - d : 0);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };

      var hoverLabel = function (p) {
        hoverG.textContent = "";
        if (net && p.f.n && !svg.classList.contains("rmap-time")) return;  // its name is already under the dot
        var s = p.f.h || short(p.f.t);  // a long title's short handle (papers.yaml, handle:)
        var t = el("text", { class: "rmap-hover", x: p.x, y: p.y - R * GROW - 5, "text-anchor": "middle" }, hoverG);
        t.textContent = s.length > 60 ? s.slice(0, 58) + "\u2026" : s;
        // keep it inside the box: shorten it if it is wider than the box, then slide it in from the edge
        var w = t.getComputedTextLength ? t.getComputedTextLength() : 0;
        while (w > W - 8 && s.length > 8) { s = s.slice(0, Math.floor(s.length * (W - 8) / w) - 1); t.textContent = s + "\u2026"; w = t.getComputedTextLength(); }
        if (w) t.setAttribute("x", Math.min(Math.max(p.x, w / 2 + 4), W - w / 2 - 4));
      };
      var enter = function (i) {
        if (pinned === null && themeOn === null && held === null) focus(i); else hoverLabel(P[i]);
        nudge(i);
        others(function (q) { q.peerHover(i); });
      };
      var leave = function () {
        nudge(null);
        if (pinned === null && themeOn === null && held === null) unfocus(); else hoverG.textContent = "";
        others(function (q) { q.peerLeave(); });
      };
      var focus = function (i, quiet) {  // quiet: no title (the reader points at the paper in the other pane)
        var p = P[i];
        svg.classList.add("rmap-dim");
        P.forEach(function (q, j) { q.g.classList.toggle("rmap-on", j === i || p.nb[j] !== undefined); });
        links.forEach(function (l) { l.e.classList.toggle("rmap-on", l.a === i || l.b === i); });
        if (quiet) hoverG.textContent = ""; else hoverLabel(p);
        showPosted(i);
        lit = i; sync();
      };
      // on the timeline, a published paper with posted: also shows the year it first came out (a hollow
      // dot in a slot kept free for it), joined to the published dot by a curve
      var G = {};
      (L.ghost || []).forEach(function (g) { G[g[0]] = [g[1], g[2]]; });
      var showPosted = function (i) {
        ghostG.textContent = "";
        var g = G[i], p = P[i];
        if (!g || !svg.classList.contains("rmap-time")) return;
        // an arc that bows over the dots between the two years (to the left of them on the tall timeline)
        var c = T[p.theme].color, x = p.tm[0], y = p.tm[1];
        var bow = Math.min(0.22 * Math.hypot(x - g[0], y - g[1]) + 8, A.tall ? 0.45 * A.colw : 0.45 * A.lane);
        var d = "M" + g[0] + "," + g[1] + " Q" + (A.tall ? Math.min(g[0], x) - 2 * bow + "," + (g[1] + y) / 2
                                                          : (g[0] + x) / 2 + "," + (Math.min(g[1], y) - 2 * bow)) + " " + x + "," + y;
        el("path", { d: d, style: "stroke:" + c }, ghostG);
        el("circle", { cx: g[0], cy: g[1], r: R, style: "stroke:" + c }, ghostG);
      };
      var unfocus = function () {
        hoverG.textContent = ""; ghostG.textContent = "";
        svg.classList.remove("rmap-dim");
        P.forEach(function (p) { p.g.classList.remove("rmap-on"); });
        links.forEach(function (l) { l.e.classList.remove("rmap-on"); });
        lit = null; sync();
      };

      // the card: opens beside the dot, inside the map's box, never over the dot
      var openPop = function (i) {
        var p = P[i], f = p.f, u = D.embed ? "" : safeUrl(f.u), img = safeUrl(f.f);  // local: embedded, the card leads to the page's list, not away
        var back = D.embed ? (themeOn !== null ? themeOn : themeBack) : null;
        if (themeOn !== null) { themeOn = null; labels.forEach(function (e) { e.classList.remove("rmap-on"); }); }
        pinned = i; held = null; focus(i, !!D.embed);  // local: embedded, the card alone names the work
        others(function (q) { q.peerPin(i); });
        themeBack = back;
        // local: the card says where the work stands, names coauthors as the site does, and lists its links
        var ven = f.v ? "<em>" + esc(f.v) + "</em>" : "";
        var stand = f.k ? (f.st === "progress" ? "Draft policy report" : "Policy report") + (f.v ? " \u00b7 " + esc(f.v) : "") + (f.st !== "progress" && (f.d || f.y) ? ", " + esc(f.d || f.y) : "")
          : f.st === "accepted" ? "Accepted" + (ven ? ", " + ven : "") : f.st === "rr" ? "Revise and resubmit" + (ven ? ", " + ven : "")
          : f.st === "working" ? "Working paper" : f.st === "progress" ? "Work in progress" : ven + yearOf(f);
        var more = (f.ln || []).map(function (l) { var h = safeUrl(l[1]); return h ? '<a href="' + esc(h) + '" target="_blank" rel="noopener">' + esc(l[0]) + "</a>" : ""; }).filter(Boolean);
        var who = f.co ? "with " + esc(f.co) : byLine(f);
        pop.innerHTML =
          '<button type="button" class="rmap-x" aria-label="Close">\u00d7</button>' +
          '<div class="rmap-head">' + (img ? '<img src="' + esc(/^(https?:|\/)/i.test(img) ? img : here + img) + '" alt="">' : "") +
          '<div><span class="rmap-tag">' + p.ts.map(function (k) { return '<span><i style="background:' + esc(T[k].color) + '"></i>' + esc(T[k].name) + "</span>"; }).join(" \u00b7 ") + "</span>" +
          (u ? '<a class="rmap-t" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(f.t) + "</a>" : '<span class="rmap-t">' + esc(f.t) + "</span>") +
          (who ? '<div class="rmap-au">' + who + "</div>" : "") + '<div class="rmap-ve">' + stand + "</div>" +
          (f.ps ? '<div class="rmap-ve">Working paper ' + esc(f.ps) + " \u2192 published " + esc(f.y) + "</div>" : "") +
          (f.aw ? '<div class="rmap-aw">' + esc(f.aw) + "</div>" : "") + "</div></div>" +
          (f.s ? '<p class="rmap-s">' + esc(f.s) + "</p>" : f.ab ? '<p class="rmap-ab">' + esc(f.ab) + "</p>" : "") +
          (D.embed ? '<p class="rmap-go"><button type="button" class="rmap-goto">' + esc(D.go || "Show in the list") + " \u2193</button></p>"
            : u || more.length ? '<p class="rmap-go">' + (u ? '<a class="rmap-main-link" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(f.go || (f.k ? "Read the report" : "Read the paper")) + " \u2197</a>" : "") + more.join("") + "</p>" : "");
        pop.hidden = false;
        pop.querySelector(".rmap-x").addEventListener("click", function (e) { e.stopPropagation(); closePop(); });
        var go = pop.querySelector(".rmap-goto");
        if (go) go.addEventListener("click", function (e) {
          e.stopPropagation();
          if (emit("rmap:select", { key: f.id, title: f.t }) && pinned !== null) closePop();
        });
        placePop(p);
      };
      pop.addEventListener("click", function (e) { e.stopPropagation(); });
      // drag the card with the mouse to see the dots under it; it then stays where it was put, for the
      // next paper too, until it is closed (a finger: hold it on the card first)
      var moved = null;
      pop.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch" || e.button !== 0 || e.target.closest("button")) return;
        var x0 = e.clientX, y0 = e.clientY, l0 = pop.offsetLeft, t0 = pop.offsetTop, on = false;
        var move = function (m) {
          var dx = m.clientX - x0, dy = m.clientY - y0;
          if (!on) {
            if (dx * dx + dy * dy < 16) return;  // a short wobble is still a click
            on = true; pop.classList.add("rmap-drag");
            var sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges();
          }
          m.preventDefault();
          var w = popHost.getBoundingClientRect();
          moved = [Math.max(0, Math.min(l0 + dx, w.width - pop.offsetWidth)), Math.max(0, Math.min(t0 + dy, w.height - 30))];
          pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px";
        };
        var up = function () {
          window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
          if (!on) return;
          pop.classList.remove("rmap-drag");
          // the click that ends a drag must not close the card
          var eat = function (c) { c.stopPropagation(); window.removeEventListener("click", eat, true); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 0);
        };
        window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
      });
      // no ghost copy of the card's picture or link when the mouse drags the card
      pop.addEventListener("dragstart", function (e) { e.preventDefault(); });
      // a finger drags the card at once, from anywhere on it; a tap on its links still works
      var grab = null;
      pop.addEventListener("touchstart", function (e) {
        if (e.touches.length !== 1) { grab = null; return; }
        var t = e.touches[0]; grab = { x: t.clientX, y: t.clientY, l: pop.offsetLeft, t: pop.offsetTop, on: false };
      }, { passive: true });
      pop.addEventListener("touchmove", function (e) {
        if (!grab || e.touches.length !== 1) return;
        e.preventDefault();  // the page never scrolls under the card
        var t = e.touches[0], dx = t.clientX - grab.x, dy = t.clientY - grab.y;
        if (!grab.on) { if (Math.abs(dx) + Math.abs(dy) < 6) return; grab.on = true; pop.classList.add("rmap-drag"); }
        var w = popHost.getBoundingClientRect();
        moved = [Math.max(0, Math.min(grab.l + dx, w.width - pop.offsetWidth)), Math.max(0, Math.min(grab.t + dy, w.height - 30))];
        pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px";
      }, { passive: false });
      pop.addEventListener("touchend", function () {
        if (grab && grab.on) {
          pop.classList.remove("rmap-drag");
          // the tap a browser may send when the finger lifts must not follow a link or close the card
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 500);
        }
        grab = null;
      });
      var placePop = function (p) {
        if (moved) { pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px"; return; }
        var r = svg.getBoundingClientRect(), w = popHost.getBoundingClientRect(), k = r.width / W;
        var x = r.left - w.left + (p.x + p.dx) * k, y = r.top - w.top + (p.y + p.dy) * k, pw = pop.offsetWidth, ph = pop.offsetHeight, gap = R * k + 14;
        // beside the dot if a side has room; otherwise above or below it
        var side = x + gap + pw <= w.width ? x + gap : x - gap - pw >= 0 ? x - gap - pw : null, top;
        if (side !== null) top = Math.max(0, Math.min(y - 40, w.height - ph));
        else {
          side = Math.max(0, Math.min(x - pw / 2, w.width - pw));
          var dn = y + R * GROW * k + 10, up = y - (R * GROW * k + 24) - ph;
          top = dn + ph <= w.height || up < 0 && w.height - y >= y ? dn : up;
        }
        pop.style.left = side + "px";
        pop.style.top = top + "px";
      };
      var closePop = function () {
        var was = pinned, th = themeBack;
        pinned = null; pop.hidden = true; moved = null; unfocus();
        if (th !== null) setTheme(th);  // local
        if (was !== null) others(function (q) { q.peerUnpin(); });
      };

      // Map / Timeline
      var animate = function (to, done) {
        var from = P.map(function (p) { return [p.x, p.y]; }), t0 = performance.now(), dur = still ? 1 : 650;
        var step = function (now) {
          var u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          P.forEach(function (p, i) { p.x = from[i][0] + (to[i][0] - from[i][0]) * e; p.y = from[i][1] + (to[i][1] - from[i][1]) * e; });
          place();
          if (u < 1) requestAnimationFrame(step); else if (done) done();
        };
        requestAnimationFrame(step);
      };
      // the map and the timeline may differ in height: grow the box before the dots move, shrink it after
      var setH = function (h) { svg.setAttribute("viewBox", "0 0 " + W + " " + h); };
      box.querySelectorAll("[data-mv]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          box.querySelectorAll("[data-mv]").forEach(function (b) { b.classList.toggle("rmap-on", b === a); });
          closePop(); nudge(null);
          // local: embedded, the topic chosen on the page stays on in both views
          if (themeOn !== null) { if (D.embed) setTheme(themeOn); else showTheme(themeOn); }
          var time = a.dataset.mv === "time";
          svg.classList.toggle("rmap-time", time);
          var h = time ? Ht : H, now = +svg.getAttribute("viewBox").split(" ")[3];
          if (h > now) setH(h);
          animate(P.map(function (p) { return time ? p.tm : p.m; }), function () { setH(h); });
        });
      });
      // what the other pane asks for
      api.peerHover = function (i) { if (pinned === null && themeOn === null && held === null) focus(i, true); nudge(i); };
      api.peerLeave = function () { nudge(null); if (pinned === null && themeOn === null && held === null) unfocus(); };
      api.peerPin = function (i) { setTheme(null); held = i; focus(i, true); };
      api.peerUnpin = function () { held = null; if (pinned === null && themeOn === null) unfocus(); };
      api.peerTheme = function (k) { unfocus(); setTheme(k); };
      api.closePop = function () { closePop(); };
      api.point = function (i) {  // local: the page points at a work (null: at none)
        if (i === null) { nudge(null); if (pinned === null && themeOn === null && held === null) unfocus(); else hoverG.textContent = ""; return; }
        if (pinned === null && themeOn === null && held === null) focus(i); else hoverLabel(P[i]);
        nudge(i);
      };
      api.where = function (ok) {
        P.forEach(function (p, i) {
          p.g.classList.toggle("rmap-out", !ok(p.f));
          if (spokes[i]) spokes[i].g.classList.toggle("rmap-out", !ok(p.f));
        });
      };
      api.esc = function () { if (pinned !== null) closePop(); else if (themeOn !== null) showTheme(themeOn); };
      api.outside = function () { if (pinned !== null) closePop(); };
      place();
      return api;
    };

    // a narrow box (a phone, or a narrow column) gets the tall layout; redraw when the width crosses over.
    // The switch point moves 20 px away from the current layout, so a scrollbar that comes and goes with
    // the new layout cannot flip it back and forth.
    // With timeline: beside, a box wide enough to show both at four fifths of their size or more gets them
    // side by side.
    var mode = null, S = D.layouts.beside;
    var fit = function () {
      var w = box.clientWidth, cut = mode === "wide" ? 580 : mode === "tall" ? 620 : 600;
      var m = w && w < cut ? "tall" : "wide";
      if (S && w >= 0.8 * (S.map.W + S.time.W + 28) + (mode === "beside" ? -20 : mode ? 20 : 0)) m = "beside";
      if (m !== mode) { mode = m; render(m); }
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener("resize", fit);
  };
  var slot = function () {
    var s = document.querySelectorAll(D.name ? '[data-research-map="' + D.name + '"]' : "[data-research-map]");
    for (var i = 0; i < s.length; i++) if (!s[i].dataset.rmapDone) return s[i];
    return null;
  };
  if (script && document.body && document.body.contains(script)) {
    var b = slot();
    if (!b && D.name) return;  // local: no box asks for this map on this page
    if (!b) { b = document.createElement("div"); script.parentNode.insertBefore(b, script); }
    draw(b);
  } else {
    var later = function () {
      var b = slot();
      if (!b && D.name) return;
      if (!b) { b = document.createElement("div"); document.body.appendChild(b); }
      draw(b);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", later); else later();
  }
  });
})();
