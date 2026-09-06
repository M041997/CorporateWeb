// Ownership data: nodes + links
// Stakes from the Big Three (BlackRock / Vanguard / State Street) are approximate,
// drawn from publicly reported 13F filings and are illustrative — not investment advice.
// Last reviewed: educational snapshot, not real-time.

window.OWNERSHIP_DATA = {
  nodes: [
    // ===== INSTITUTIONAL INVESTORS (the punchline) =====
    { id: "blackrock", label: "BlackRock", type: "investor", note: "World's largest asset manager (~$10T AUM). Holds ~6–8% of nearly every S&P 500 company." },
    { id: "vanguard", label: "Vanguard", type: "investor", note: "~$8T AUM. Mutual / employee-owned. Holds ~8–10% of most large US public companies." },
    { id: "statestreet", label: "State Street", type: "investor", note: "~$4T AUM. Holds ~3–5% of most large US public companies." },

    // ===== PRIVATE / FAMILY / PE OWNERS =====
    { id: "mars_family", label: "Mars family", type: "private_company", note: "Family owners of Mars, Incorporated." },
    { id: "besnier_family", label: "Besnier family", type: "private_company", note: "Family owners behind Lactalis." },
    { id: "dfa_members", label: "DFA farmer members", type: "private_company", note: "Farmer cooperative members who own Dairy Farmers of America." },
    { id: "pai_partners", label: "PAI Partners", type: "private_company", note: "Private equity firm; majority owner of Tropicana Brands Group." },
    { id: "one_rock", label: "One Rock Capital", type: "private_company", note: "Private equity owner connected to BlueTriton / Primo Brands." },
    { id: "metropoulos", label: "Metropoulos & Co.", type: "private_company", note: "Family-owned investment firm connected to BlueTriton / Primo Brands." },

    // ===== BEVERAGES =====
    { id: "cocacola_co", label: "The Coca-Cola Company", type: "conglomerate", ticker: "KO" },
    { id: "pepsico", label: "PepsiCo", type: "conglomerate", ticker: "PEP" },
    { id: "kdp", label: "Keurig Dr Pepper", type: "conglomerate", ticker: "KDP" },
    { id: "tropicana_group", label: "Tropicana Brands Group", type: "private_company", note: "Formed when PepsiCo sold majority control of Tropicana, Naked Juice, and related juice brands to PAI Partners; PepsiCo retained a minority stake." },

    { id: "b_coke", label: "Coca-Cola", type: "brand" },
    { id: "b_sprite", label: "Sprite", type: "brand" },
    { id: "b_fanta", label: "Fanta", type: "brand" },
    { id: "b_minutemaid", label: "Minute Maid", type: "brand" },
    { id: "b_powerade", label: "Powerade", type: "brand" },
    { id: "b_dasani", label: "Dasani", type: "brand" },
    { id: "b_smartwater", label: "Smartwater", type: "brand" },
    { id: "b_topochico", label: "Topo Chico", type: "brand" },
    { id: "b_bodyarmor", label: "BodyArmor", type: "brand" },
    { id: "b_costa", label: "Costa Coffee", type: "brand" },
    { id: "b_honesttea", label: "Honest Tea", type: "brand" },
    { id: "b_vitaminwater", label: "Vitaminwater", type: "brand" },
    { id: "fairlife", label: "Fairlife", type: "subsidiary", note: "Acquired by Coca-Cola Co. in 2020." },

    { id: "b_pepsi", label: "Pepsi", type: "brand" },
    { id: "b_mtdew", label: "Mountain Dew", type: "brand" },
    { id: "b_gatorade", label: "Gatorade", type: "brand" },
    { id: "b_lays", label: "Lay's", type: "brand" },
    { id: "b_doritos", label: "Doritos", type: "brand" },
    { id: "b_cheetos", label: "Cheetos", type: "brand" },
    { id: "b_tostitos", label: "Tostitos", type: "brand" },
    { id: "b_quaker", label: "Quaker Oats", type: "brand" },
    { id: "b_aquafina", label: "Aquafina", type: "brand" },
    { id: "b_sodastream", label: "SodaStream", type: "brand" },
    { id: "b_naked", label: "Naked Juice", type: "brand" },
    { id: "b_tropicana", label: "Tropicana", type: "brand", note: "Part of Tropicana Brands Group; PepsiCo retained a minority interest after selling majority control to PAI Partners." },

    { id: "b_drpepper", label: "Dr Pepper", type: "brand" },
    { id: "b_7up", label: "7UP", type: "brand" },
    { id: "b_snapple", label: "Snapple", type: "brand" },
    { id: "b_canadadry", label: "Canada Dry", type: "brand" },
    { id: "b_sunkist", label: "Sunkist", type: "brand" },
    { id: "b_keurig", label: "Keurig", type: "brand" },

    // ===== SNACKS / PACKAGED FOOD =====
    { id: "mondelez", label: "Mondelez International", type: "conglomerate", ticker: "MDLZ" },
    { id: "krafth_heinz", label: "Kraft Heinz", type: "conglomerate", ticker: "KHC" },
    { id: "general_mills", label: "General Mills", type: "conglomerate", ticker: "GIS" },
    { id: "hershey", label: "The Hershey Company", type: "conglomerate", ticker: "HSY" },
    { id: "kellanova", label: "Kellanova", type: "subsidiary", note: "Snack-focused spin-off of Kellogg's (2023). Acquired by Mars in December 2025." },
    { id: "wk_kellogg", label: "WK Kellogg Co", type: "conglomerate", ticker: "KLG", note: "Cereal-focused spin-off of Kellogg's (2023)." },
    { id: "conagra", label: "Conagra Brands", type: "conglomerate", ticker: "CAG" },
    { id: "mars", label: "Mars, Incorporated", type: "private_company", note: "Privately held by the Mars family. Owns Kellanova after the 2025 acquisition." },

    { id: "b_oreo", label: "Oreo", type: "brand" },
    { id: "b_cadbury", label: "Cadbury", type: "brand" },
    { id: "b_toblerone", label: "Toblerone", type: "brand" },
    { id: "b_ritz", label: "Ritz", type: "brand" },
    { id: "b_triscuit", label: "Triscuit", type: "brand" },
    { id: "b_wheatthins", label: "Wheat Thins", type: "brand" },
    { id: "b_chipsahoy", label: "Chips Ahoy!", type: "brand" },
    { id: "b_sourpatch", label: "Sour Patch Kids", type: "brand" },
    { id: "b_trident", label: "Trident", type: "brand" },
    { id: "b_tang", label: "Tang", type: "brand" },

    { id: "b_kraft", label: "Kraft", type: "brand" },
    { id: "b_heinz", label: "Heinz", type: "brand" },
    { id: "b_oscarmayer", label: "Oscar Mayer", type: "brand" },
    { id: "b_philadelphia", label: "Philadelphia Cream Cheese", type: "brand" },
    { id: "b_velveeta", label: "Velveeta", type: "brand" },
    { id: "b_koolaid", label: "Kool-Aid", type: "brand" },
    { id: "b_caprisun", label: "Capri Sun (US)", type: "brand" },
    { id: "b_jello", label: "Jell-O", type: "brand" },
    { id: "b_maxwell", label: "Maxwell House", type: "brand" },
    { id: "b_oreida", label: "Ore-Ida", type: "brand" },
    { id: "b_lunchables", label: "Lunchables", type: "brand" },

    { id: "b_cheerios", label: "Cheerios", type: "brand" },
    { id: "b_luckycharms", label: "Lucky Charms", type: "brand" },
    { id: "b_wheaties", label: "Wheaties", type: "brand" },
    { id: "b_pillsbury", label: "Pillsbury", type: "brand" },
    { id: "b_bettycrocker", label: "Betty Crocker", type: "brand" },
    { id: "b_haagendazs_us", label: "Häagen-Dazs (US)", type: "brand" },
    { id: "b_yoplait_us", label: "Yoplait (US)", type: "brand" },
    { id: "b_naturevalley", label: "Nature Valley", type: "brand" },
    { id: "b_annies", label: "Annie's", type: "brand" },
    { id: "b_bluebuffalo", label: "Blue Buffalo", type: "brand" },

    { id: "b_hersheys", label: "Hershey's", type: "brand" },
    { id: "b_reeses", label: "Reese's", type: "brand" },
    { id: "b_kitkat_us", label: "Kit Kat (US)", type: "brand", note: "Licensed by Hershey in the US; owned by Nestlé everywhere else." },
    { id: "b_twizzlers", label: "Twizzlers", type: "brand" },
    { id: "b_jollyrancher", label: "Jolly Rancher", type: "brand" },
    { id: "b_icebreakers", label: "Ice Breakers", type: "brand" },

    { id: "b_pringles", label: "Pringles", type: "brand" },
    { id: "b_cheezit", label: "Cheez-It", type: "brand" },
    { id: "b_poptarts", label: "Pop-Tarts", type: "brand" },
    { id: "b_eggo", label: "Eggo", type: "brand" },
    { id: "b_frostedflakes", label: "Frosted Flakes", type: "brand" },
    { id: "b_cornflakes", label: "Corn Flakes", type: "brand" },
    { id: "b_frootloops", label: "Froot Loops", type: "brand" },
    { id: "b_specialk", label: "Special K", type: "brand" },

    { id: "b_healthychoice", label: "Healthy Choice", type: "brand" },
    { id: "b_mariecallenders", label: "Marie Callender's", type: "brand" },
    { id: "b_slimjim", label: "Slim Jim", type: "brand" },
    { id: "b_hunts", label: "Hunt's", type: "brand" },
    { id: "b_orville", label: "Orville Redenbacher's", type: "brand" },
    { id: "b_reddiwip", label: "Reddi-wip", type: "brand" },
    { id: "b_birdseye", label: "Birds Eye", type: "brand" },
    { id: "b_vlasic", label: "Vlasic", type: "brand" },

    { id: "b_snickers", label: "Snickers", type: "brand" },
    { id: "b_mms", label: "M&M's", type: "brand" },
    { id: "b_twix", label: "Twix", type: "brand" },
    { id: "b_milkyway", label: "Milky Way", type: "brand" },
    { id: "b_skittles", label: "Skittles", type: "brand" },
    { id: "b_starburst", label: "Starburst", type: "brand" },
    { id: "b_bensoriginal", label: "Ben's Original", type: "brand" },
    { id: "b_pedigree", label: "Pedigree", type: "brand" },
    { id: "b_whiskas", label: "Whiskas", type: "brand" },
    { id: "b_iams", label: "Iams", type: "brand" },

    // ===== HOUSEHOLD / PERSONAL CARE =====
    { id: "pg", label: "Procter & Gamble", type: "conglomerate", ticker: "PG" },
    { id: "unilever", label: "Unilever", type: "conglomerate", ticker: "UL" },

    { id: "b_tide", label: "Tide", type: "brand" },
    { id: "b_pampers", label: "Pampers", type: "brand" },
    { id: "b_gillette", label: "Gillette", type: "brand" },
    { id: "b_crest", label: "Crest", type: "brand" },
    { id: "b_oralb", label: "Oral-B", type: "brand" },
    { id: "b_olay", label: "Olay", type: "brand" },
    { id: "b_pantene", label: "Pantene", type: "brand" },
    { id: "b_headshoulders", label: "Head & Shoulders", type: "brand" },
    { id: "b_bounty", label: "Bounty", type: "brand" },
    { id: "b_charmin", label: "Charmin", type: "brand" },
    { id: "b_dawn", label: "Dawn", type: "brand" },
    { id: "b_febreze", label: "Febreze", type: "brand" },
    { id: "b_oldspice", label: "Old Spice", type: "brand" },
    { id: "b_vicks", label: "Vicks", type: "brand" },

    { id: "b_dove", label: "Dove", type: "brand" },
    { id: "b_axe", label: "Axe", type: "brand" },
    { id: "b_hellmanns", label: "Hellmann's", type: "brand" },
    { id: "b_benjerrys", label: "Ben & Jerry's", type: "brand" },
    { id: "b_breyers_us", label: "Breyers (US)", type: "brand" },
    { id: "b_magnum", label: "Magnum", type: "brand" },
    { id: "b_knorr", label: "Knorr", type: "brand" },
    { id: "b_vaseline", label: "Vaseline", type: "brand" },
    { id: "b_qtips", label: "Q-tips", type: "brand" },

    // ===== NESTLÉ & DAIRY =====
    { id: "nestle", label: "Nestlé", type: "conglomerate", ticker: "NSRGY", note: "Swiss multinational; not on US exchanges directly but ADR widely held by US institutions." },
    { id: "danone", label: "Danone", type: "conglomerate", ticker: "DANOY" },
    { id: "saputo", label: "Saputo", type: "conglomerate", ticker: "SAP.TO" },
    { id: "lactalis", label: "Lactalis", type: "private_company", note: "Privately held by the Besnier family — France's biggest dairy company." },
    { id: "dfa", label: "Dairy Farmers of America", type: "private_company", note: "Farmer-owned cooperative; acquired Dean Foods + Borden Dairy in 2020." },
    { id: "bluetriton", label: "BlueTriton Brands", type: "private_company", note: "Spun off from Nestlé Waters in 2021; owned by One Rock Capital + Metropoulos." },

    { id: "b_gerber", label: "Gerber", type: "brand" },
    { id: "b_digiorno", label: "DiGiorno", type: "brand" },
    { id: "b_stouffers", label: "Stouffer's", type: "brand" },
    { id: "b_hotpockets", label: "Hot Pockets", type: "brand" },
    { id: "b_leancuisine", label: "Lean Cuisine", type: "brand" },
    { id: "b_tollhouse", label: "Toll House", type: "brand" },
    { id: "b_coffeemate", label: "Coffee Mate", type: "brand" },
    { id: "b_nescafe", label: "Nescafé", type: "brand" },
    { id: "b_haagendazs_intl", label: "Häagen-Dazs (intl)", type: "brand" },
    { id: "b_purina", label: "Purina", type: "brand" },
    { id: "b_kitkat_intl", label: "Kit Kat (intl)", type: "brand" },
    { id: "b_vitalproteins", label: "Vital Proteins", type: "brand" },

    { id: "b_dannon", label: "Dannon", type: "brand" },
    { id: "b_activia", label: "Activia", type: "brand" },
    { id: "b_oikos", label: "Oikos", type: "brand" },
    { id: "b_silk", label: "Silk", type: "brand" },
    { id: "b_horizon", label: "Horizon Organic", type: "brand" },
    { id: "b_evian", label: "Evian", type: "brand" },

    { id: "b_president", label: "Président", type: "brand" },
    { id: "b_stonyfield", label: "Stonyfield", type: "brand" },
    { id: "b_galbani", label: "Galbani", type: "brand" },

    { id: "b_polandspring", label: "Poland Spring", type: "brand" },
    { id: "b_deerpark", label: "Deer Park", type: "brand" },
    { id: "b_arrowhead", label: "Arrowhead", type: "brand" },
    { id: "b_ozarka", label: "Ozarka", type: "brand" },
    { id: "b_purelife", label: "Pure Life", type: "brand" },

    { id: "b_deans", label: "Dean's Milk", type: "brand" },
    { id: "b_trumoo", label: "TruMoo", type: "brand" },
    { id: "b_borden", label: "Borden Dairy", type: "brand" },

    { id: "b_stella", label: "Stella", type: "brand" },
    { id: "b_frigo", label: "Frigo Cheese Heads", type: "brand" },
    { id: "b_treasurecave", label: "Treasure Cave", type: "brand" },
    { id: "b_montchevre", label: "Montchevre", type: "brand" },

    // ===== MEDIA & NEWS =====
    { id: "comcast", label: "Comcast", type: "conglomerate", ticker: "CMCSA" },
    { id: "nbcuniversal", label: "NBCUniversal", type: "subsidiary" },
    { id: "disney", label: "The Walt Disney Company", type: "conglomerate", ticker: "DIS" },
    { id: "wbd", label: "Warner Bros. Discovery", type: "conglomerate", ticker: "WBD" },
    { id: "paramount", label: "Paramount Global", type: "conglomerate", ticker: "PARA" },
    { id: "fox", label: "Fox Corporation", type: "conglomerate", ticker: "FOXA" },
    { id: "newscorp", label: "News Corp", type: "conglomerate", ticker: "NWSA" },
    { id: "nyt", label: "The New York Times Company", type: "conglomerate", ticker: "NYT" },
    { id: "gannett", label: "Gannett", type: "conglomerate", ticker: "GCI" },
    { id: "sinclair", label: "Sinclair", type: "conglomerate", ticker: "SBGI" },
    { id: "nexstar", label: "Nexstar Media Group", type: "conglomerate", ticker: "NXST" },
    { id: "iheart", label: "iHeartMedia", type: "conglomerate", ticker: "IHRT" },

    { id: "m_nbc", label: "NBC", type: "brand" },
    { id: "m_msnbc", label: "MSNBC", type: "brand" },
    { id: "m_cnbc", label: "CNBC", type: "brand" },
    { id: "m_bravo", label: "Bravo", type: "brand" },
    { id: "m_usanetwork", label: "USA Network", type: "brand" },
    { id: "m_telemundo", label: "Telemundo", type: "brand" },
    { id: "m_universalpics", label: "Universal Pictures", type: "brand" },
    { id: "m_peacock", label: "Peacock", type: "brand" },
    { id: "m_sky", label: "Sky", type: "brand" },

    { id: "m_abc", label: "ABC", type: "brand" },
    { id: "m_espn", label: "ESPN", type: "brand" },
    { id: "m_disneyplus", label: "Disney+", type: "brand" },
    { id: "m_hulu", label: "Hulu", type: "brand" },
    { id: "m_marvel", label: "Marvel", type: "brand" },
    { id: "m_lucasfilm", label: "Lucasfilm", type: "brand" },
    { id: "m_pixar", label: "Pixar", type: "brand" },
    { id: "m_natgeo", label: "National Geographic", type: "brand" },
    { id: "m_fx", label: "FX", type: "brand" },
    { id: "m_searchlight", label: "Searchlight Pictures", type: "brand" },
    { id: "m_20thcentury", label: "20th Century Studios", type: "brand" },

    { id: "m_cnn", label: "CNN", type: "brand" },
    { id: "m_hbo", label: "HBO / Max", type: "brand" },
    { id: "m_tnt", label: "TNT", type: "brand" },
    { id: "m_tbs", label: "TBS", type: "brand" },
    { id: "m_cartoon", label: "Cartoon Network", type: "brand" },
    { id: "m_discovery", label: "Discovery Channel", type: "brand" },
    { id: "m_foodnetwork", label: "Food Network", type: "brand" },
    { id: "m_hgtv", label: "HGTV", type: "brand" },
    { id: "m_wbpics", label: "Warner Bros. Pictures", type: "brand" },
    { id: "m_dcstudios", label: "DC Studios", type: "brand" },

    { id: "m_cbs", label: "CBS", type: "brand" },
    { id: "m_mtv", label: "MTV", type: "brand" },
    { id: "m_comedycentral", label: "Comedy Central", type: "brand" },
    { id: "m_nick", label: "Nickelodeon", type: "brand" },
    { id: "m_showtime", label: "Showtime", type: "brand" },
    { id: "m_parampics", label: "Paramount Pictures", type: "brand" },
    { id: "m_paramountplus", label: "Paramount+", type: "brand" },
    { id: "m_pluto", label: "Pluto TV", type: "brand" },

    { id: "m_foxnews", label: "Fox News", type: "brand" },
    { id: "m_foxsports", label: "Fox Sports", type: "brand" },
    { id: "m_foxbroadcasting", label: "Fox Broadcasting", type: "brand" },
    { id: "m_foxbusiness", label: "Fox Business", type: "brand" },
    { id: "m_tubi", label: "Tubi", type: "brand" },

    { id: "m_wsj", label: "Wall Street Journal", type: "brand" },
    { id: "m_nypost", label: "New York Post", type: "brand" },
    { id: "m_dowjones", label: "Dow Jones", type: "brand" },
    { id: "m_harpercollins", label: "HarperCollins", type: "brand" },
    { id: "m_barrons", label: "Barron's", type: "brand" },
    { id: "m_marketwatch", label: "MarketWatch", type: "brand" },

    { id: "m_nytimes", label: "New York Times", type: "brand" },
    { id: "m_athletic", label: "The Athletic", type: "brand" },
    { id: "m_wirecutter", label: "Wirecutter", type: "brand" },

    { id: "m_usatoday", label: "USA Today", type: "brand" },
    { id: "m_local_papers", label: "200+ local US papers", type: "brand" },

    { id: "m_sinclair_stations", label: "~185 local TV stations", type: "brand" },
    { id: "m_nexstar_stations", label: "~200 local TV stations", type: "brand" },
    { id: "m_thecw", label: "The CW", type: "brand" },
    { id: "m_newsnation", label: "NewsNation", type: "brand" },
    { id: "m_thehill", label: "The Hill", type: "brand" },

    { id: "m_iheartstations", label: "~850 radio stations", type: "brand" },
  ],

  links: [
    // ===== BIG THREE → MAJOR PUBLIC CONGLOMERATES =====
    // Approximate stakes; numbers are illustrative (rounded from publicly disclosed 13F filings, recent vintage).
    { source: "blackrock", target: "cocacola_co", type: "equity", pct: 7.3 },
    { source: "vanguard", target: "cocacola_co", type: "equity", pct: 8.9 },
    { source: "statestreet", target: "cocacola_co", type: "equity", pct: 4.1 },

    { source: "blackrock", target: "pepsico", type: "equity", pct: 7.2 },
    { source: "vanguard", target: "pepsico", type: "equity", pct: 9.1 },
    { source: "statestreet", target: "pepsico", type: "equity", pct: 4.0 },

    { source: "blackrock", target: "kdp", type: "equity", pct: 5.8 },
    { source: "vanguard", target: "kdp", type: "equity", pct: 7.1 },

    { source: "blackrock", target: "mondelez", type: "equity", pct: 7.5 },
    { source: "vanguard", target: "mondelez", type: "equity", pct: 9.0 },
    { source: "statestreet", target: "mondelez", type: "equity", pct: 4.5 },

    { source: "blackrock", target: "krafth_heinz", type: "equity", pct: 3.4 },
    { source: "vanguard", target: "krafth_heinz", type: "equity", pct: 5.9 },

    { source: "blackrock", target: "general_mills", type: "equity", pct: 8.6 },
    { source: "vanguard", target: "general_mills", type: "equity", pct: 9.4 },
    { source: "statestreet", target: "general_mills", type: "equity", pct: 4.7 },

    { source: "blackrock", target: "hershey", type: "equity", pct: 8.0 },
    { source: "vanguard", target: "hershey", type: "equity", pct: 9.5 },

    { source: "blackrock", target: "wk_kellogg", type: "equity", pct: 6.4 },
    { source: "vanguard", target: "wk_kellogg", type: "equity", pct: 5.9 },

    { source: "blackrock", target: "conagra", type: "equity", pct: 9.4 },
    { source: "vanguard", target: "conagra", type: "equity", pct: 11.2 },

    { source: "blackrock", target: "pg", type: "equity", pct: 6.5 },
    { source: "vanguard", target: "pg", type: "equity", pct: 8.7 },
    { source: "statestreet", target: "pg", type: "equity", pct: 4.0 },

    { source: "blackrock", target: "unilever", type: "equity", pct: 6.2 },
    { source: "vanguard", target: "unilever", type: "equity", pct: 3.4 },

    { source: "blackrock", target: "nestle", type: "equity", pct: 5.6 },
    { source: "vanguard", target: "nestle", type: "equity", pct: 3.8 },

    { source: "blackrock", target: "danone", type: "equity", pct: 4.9 },
    { source: "vanguard", target: "danone", type: "equity", pct: 2.7 },

    // Saputo is majority family-controlled, so institutional stakes are smaller.
    { source: "blackrock", target: "saputo", type: "equity", pct: 2.4 },
    { source: "vanguard", target: "saputo", type: "equity", pct: 1.8 },

    // Media
    { source: "blackrock", target: "comcast", type: "equity", pct: 7.8 },
    { source: "vanguard", target: "comcast", type: "equity", pct: 8.7 },
    { source: "statestreet", target: "comcast", type: "equity", pct: 4.3 },

    { source: "blackrock", target: "disney", type: "equity", pct: 6.8 },
    { source: "vanguard", target: "disney", type: "equity", pct: 8.0 },
    { source: "statestreet", target: "disney", type: "equity", pct: 4.0 },

    { source: "blackrock", target: "wbd", type: "equity", pct: 6.3 },
    { source: "vanguard", target: "wbd", type: "equity", pct: 9.1 },

    { source: "blackrock", target: "paramount", type: "equity", pct: 6.6 },
    { source: "vanguard", target: "paramount", type: "equity", pct: 8.4 },

    { source: "blackrock", target: "fox", type: "equity", pct: 5.5 },
    { source: "vanguard", target: "fox", type: "equity", pct: 7.5 },

    { source: "blackrock", target: "newscorp", type: "equity", pct: 5.2 },
    { source: "vanguard", target: "newscorp", type: "equity", pct: 7.0 },

    { source: "blackrock", target: "nyt", type: "equity", pct: 8.2 },
    { source: "vanguard", target: "nyt", type: "equity", pct: 11.6 },

    { source: "blackrock", target: "gannett", type: "equity", pct: 8.0 },
    { source: "vanguard", target: "gannett", type: "equity", pct: 9.5 },

    { source: "blackrock", target: "sinclair", type: "equity", pct: 7.4 },
    { source: "vanguard", target: "sinclair", type: "equity", pct: 9.2 },

    { source: "blackrock", target: "nexstar", type: "equity", pct: 9.6 },
    { source: "vanguard", target: "nexstar", type: "equity", pct: 11.1 },

    { source: "blackrock", target: "iheart", type: "equity", pct: 5.0 },
    { source: "vanguard", target: "iheart", type: "equity", pct: 6.5 },

    // ===== PRIVATE / FAMILY / PE OWNER CHAINS =====
    { source: "mars_family", target: "mars", type: "subsidiary" },
    { source: "mars", target: "kellanova", type: "subsidiary" },
    { source: "besnier_family", target: "lactalis", type: "subsidiary" },
    { source: "dfa_members", target: "dfa", type: "subsidiary" },
    { source: "pai_partners", target: "tropicana_group", type: "subsidiary" },
    { source: "pepsico", target: "tropicana_group", type: "equity", pct: 39 },
    { source: "one_rock", target: "bluetriton", type: "subsidiary" },
    { source: "metropoulos", target: "bluetriton", type: "subsidiary" },

    // ===== COCA-COLA → BRANDS =====
    { source: "cocacola_co", target: "b_coke", type: "owns_brand" },
    { source: "cocacola_co", target: "b_sprite", type: "owns_brand" },
    { source: "cocacola_co", target: "b_fanta", type: "owns_brand" },
    { source: "cocacola_co", target: "b_minutemaid", type: "owns_brand" },
    { source: "cocacola_co", target: "b_powerade", type: "owns_brand" },
    { source: "cocacola_co", target: "b_dasani", type: "owns_brand" },
    { source: "cocacola_co", target: "b_smartwater", type: "owns_brand" },
    { source: "cocacola_co", target: "b_topochico", type: "owns_brand" },
    { source: "cocacola_co", target: "b_bodyarmor", type: "owns_brand" },
    { source: "cocacola_co", target: "b_costa", type: "owns_brand" },
    { source: "cocacola_co", target: "b_honesttea", type: "owns_brand" },
    { source: "cocacola_co", target: "b_vitaminwater", type: "owns_brand" },
    { source: "cocacola_co", target: "fairlife", type: "subsidiary" },

    // ===== PEPSICO → BRANDS =====
    { source: "pepsico", target: "b_pepsi", type: "owns_brand" },
    { source: "pepsico", target: "b_mtdew", type: "owns_brand" },
    { source: "pepsico", target: "b_gatorade", type: "owns_brand" },
    { source: "pepsico", target: "b_lays", type: "owns_brand" },
    { source: "pepsico", target: "b_doritos", type: "owns_brand" },
    { source: "pepsico", target: "b_cheetos", type: "owns_brand" },
    { source: "pepsico", target: "b_tostitos", type: "owns_brand" },
    { source: "pepsico", target: "b_quaker", type: "owns_brand" },
    { source: "pepsico", target: "b_aquafina", type: "owns_brand" },
    { source: "pepsico", target: "b_sodastream", type: "owns_brand" },

    // ===== TROPICANA BRANDS GROUP → BRANDS =====
    { source: "tropicana_group", target: "b_naked", type: "owns_brand" },
    { source: "tropicana_group", target: "b_tropicana", type: "owns_brand" },

    // ===== KDP → BRANDS =====
    { source: "kdp", target: "b_drpepper", type: "owns_brand" },
    { source: "kdp", target: "b_7up", type: "owns_brand" },
    { source: "kdp", target: "b_snapple", type: "owns_brand" },
    { source: "kdp", target: "b_canadadry", type: "owns_brand" },
    { source: "kdp", target: "b_sunkist", type: "owns_brand" },
    { source: "kdp", target: "b_keurig", type: "owns_brand" },

    // ===== MONDELEZ → BRANDS =====
    { source: "mondelez", target: "b_oreo", type: "owns_brand" },
    { source: "mondelez", target: "b_cadbury", type: "owns_brand" },
    { source: "mondelez", target: "b_toblerone", type: "owns_brand" },
    { source: "mondelez", target: "b_ritz", type: "owns_brand" },
    { source: "mondelez", target: "b_triscuit", type: "owns_brand" },
    { source: "mondelez", target: "b_wheatthins", type: "owns_brand" },
    { source: "mondelez", target: "b_chipsahoy", type: "owns_brand" },
    { source: "mondelez", target: "b_sourpatch", type: "owns_brand" },
    { source: "mondelez", target: "b_trident", type: "owns_brand" },
    { source: "mondelez", target: "b_tang", type: "owns_brand" },

    // ===== KRAFT HEINZ → BRANDS =====
    { source: "krafth_heinz", target: "b_kraft", type: "owns_brand" },
    { source: "krafth_heinz", target: "b_heinz", type: "owns_brand" },
    { source: "krafth_heinz", target: "b_oscarmayer", type: "owns_brand" },
    { source: "krafth_heinz", target: "b_philadelphia", type: "owns_brand" },
    { source: "krafth_heinz", target: "b_velveeta", type: "owns_brand" },
    { source: "krafth_heinz", target: "b_koolaid", type: "owns_brand" },
    { source: "krafth_heinz", target: "b_caprisun", type: "owns_brand" },
    { source: "krafth_heinz", target: "b_jello", type: "owns_brand" },
    { source: "krafth_heinz", target: "b_maxwell", type: "owns_brand" },
    { source: "krafth_heinz", target: "b_oreida", type: "owns_brand" },
    { source: "krafth_heinz", target: "b_lunchables", type: "owns_brand" },

    // ===== GENERAL MILLS → BRANDS =====
    { source: "general_mills", target: "b_cheerios", type: "owns_brand" },
    { source: "general_mills", target: "b_luckycharms", type: "owns_brand" },
    { source: "general_mills", target: "b_wheaties", type: "owns_brand" },
    { source: "general_mills", target: "b_pillsbury", type: "owns_brand" },
    { source: "general_mills", target: "b_bettycrocker", type: "owns_brand" },
    { source: "general_mills", target: "b_haagendazs_us", type: "owns_brand" },
    { source: "general_mills", target: "b_yoplait_us", type: "owns_brand" },
    { source: "general_mills", target: "b_naturevalley", type: "owns_brand" },
    { source: "general_mills", target: "b_annies", type: "owns_brand" },
    { source: "general_mills", target: "b_bluebuffalo", type: "owns_brand" },

    // ===== HERSHEY → BRANDS =====
    { source: "hershey", target: "b_hersheys", type: "owns_brand" },
    { source: "hershey", target: "b_reeses", type: "owns_brand" },
    { source: "hershey", target: "b_kitkat_us", type: "owns_brand" },
    { source: "hershey", target: "b_twizzlers", type: "owns_brand" },
    { source: "hershey", target: "b_jollyrancher", type: "owns_brand" },
    { source: "hershey", target: "b_icebreakers", type: "owns_brand" },

    // ===== KELLANOVA / WK KELLOGG → BRANDS =====
    { source: "kellanova", target: "b_pringles", type: "owns_brand" },
    { source: "kellanova", target: "b_cheezit", type: "owns_brand" },
    { source: "kellanova", target: "b_poptarts", type: "owns_brand" },
    { source: "kellanova", target: "b_eggo", type: "owns_brand" },

    { source: "wk_kellogg", target: "b_frostedflakes", type: "owns_brand" },
    { source: "wk_kellogg", target: "b_cornflakes", type: "owns_brand" },
    { source: "wk_kellogg", target: "b_frootloops", type: "owns_brand" },
    { source: "wk_kellogg", target: "b_specialk", type: "owns_brand" },

    // ===== CONAGRA → BRANDS =====
    { source: "conagra", target: "b_healthychoice", type: "owns_brand" },
    { source: "conagra", target: "b_mariecallenders", type: "owns_brand" },
    { source: "conagra", target: "b_slimjim", type: "owns_brand" },
    { source: "conagra", target: "b_hunts", type: "owns_brand" },
    { source: "conagra", target: "b_orville", type: "owns_brand" },
    { source: "conagra", target: "b_reddiwip", type: "owns_brand" },
    { source: "conagra", target: "b_birdseye", type: "owns_brand" },
    { source: "conagra", target: "b_vlasic", type: "owns_brand" },

    // ===== MARS → BRANDS =====
    { source: "mars", target: "b_snickers", type: "owns_brand" },
    { source: "mars", target: "b_mms", type: "owns_brand" },
    { source: "mars", target: "b_twix", type: "owns_brand" },
    { source: "mars", target: "b_milkyway", type: "owns_brand" },
    { source: "mars", target: "b_skittles", type: "owns_brand" },
    { source: "mars", target: "b_starburst", type: "owns_brand" },
    { source: "mars", target: "b_bensoriginal", type: "owns_brand" },
    { source: "mars", target: "b_pedigree", type: "owns_brand" },
    { source: "mars", target: "b_whiskas", type: "owns_brand" },
    { source: "mars", target: "b_iams", type: "owns_brand" },

    // ===== P&G → BRANDS =====
    { source: "pg", target: "b_tide", type: "owns_brand" },
    { source: "pg", target: "b_pampers", type: "owns_brand" },
    { source: "pg", target: "b_gillette", type: "owns_brand" },
    { source: "pg", target: "b_crest", type: "owns_brand" },
    { source: "pg", target: "b_oralb", type: "owns_brand" },
    { source: "pg", target: "b_olay", type: "owns_brand" },
    { source: "pg", target: "b_pantene", type: "owns_brand" },
    { source: "pg", target: "b_headshoulders", type: "owns_brand" },
    { source: "pg", target: "b_bounty", type: "owns_brand" },
    { source: "pg", target: "b_charmin", type: "owns_brand" },
    { source: "pg", target: "b_dawn", type: "owns_brand" },
    { source: "pg", target: "b_febreze", type: "owns_brand" },
    { source: "pg", target: "b_oldspice", type: "owns_brand" },
    { source: "pg", target: "b_vicks", type: "owns_brand" },

    // ===== UNILEVER → BRANDS =====
    { source: "unilever", target: "b_dove", type: "owns_brand" },
    { source: "unilever", target: "b_axe", type: "owns_brand" },
    { source: "unilever", target: "b_hellmanns", type: "owns_brand" },
    { source: "unilever", target: "b_benjerrys", type: "owns_brand" },
    { source: "unilever", target: "b_breyers_us", type: "owns_brand" },
    { source: "unilever", target: "b_magnum", type: "owns_brand" },
    { source: "unilever", target: "b_knorr", type: "owns_brand" },
    { source: "unilever", target: "b_vaseline", type: "owns_brand" },
    { source: "unilever", target: "b_qtips", type: "owns_brand" },

    // ===== NESTLÉ → BRANDS =====
    { source: "nestle", target: "b_gerber", type: "owns_brand" },
    { source: "nestle", target: "b_digiorno", type: "owns_brand" },
    { source: "nestle", target: "b_stouffers", type: "owns_brand" },
    { source: "nestle", target: "b_hotpockets", type: "owns_brand" },
    { source: "nestle", target: "b_leancuisine", type: "owns_brand" },
    { source: "nestle", target: "b_tollhouse", type: "owns_brand" },
    { source: "nestle", target: "b_coffeemate", type: "owns_brand" },
    { source: "nestle", target: "b_nescafe", type: "owns_brand" },
    { source: "nestle", target: "b_haagendazs_intl", type: "owns_brand" },
    { source: "nestle", target: "b_purina", type: "owns_brand" },
    { source: "nestle", target: "b_kitkat_intl", type: "owns_brand" },
    { source: "nestle", target: "b_vitalproteins", type: "owns_brand" },

    // ===== DANONE → BRANDS =====
    { source: "danone", target: "b_dannon", type: "owns_brand" },
    { source: "danone", target: "b_activia", type: "owns_brand" },
    { source: "danone", target: "b_oikos", type: "owns_brand" },
    { source: "danone", target: "b_silk", type: "owns_brand" },
    { source: "danone", target: "b_horizon", type: "owns_brand" },
    { source: "danone", target: "b_evian", type: "owns_brand" },

    // ===== LACTALIS → BRANDS =====
    { source: "lactalis", target: "b_president", type: "owns_brand" },
    { source: "lactalis", target: "b_stonyfield", type: "owns_brand" },
    { source: "lactalis", target: "b_galbani", type: "owns_brand" },

    // ===== BLUETRITON (formerly Nestlé Waters NA) → BRANDS =====
    { source: "bluetriton", target: "b_polandspring", type: "owns_brand" },
    { source: "bluetriton", target: "b_deerpark", type: "owns_brand" },
    { source: "bluetriton", target: "b_arrowhead", type: "owns_brand" },
    { source: "bluetriton", target: "b_ozarka", type: "owns_brand" },
    { source: "bluetriton", target: "b_purelife", type: "owns_brand" },

    // ===== DAIRY FARMERS OF AMERICA → BRANDS =====
    { source: "dfa", target: "b_deans", type: "owns_brand" },
    { source: "dfa", target: "b_trumoo", type: "owns_brand" },
    { source: "dfa", target: "b_borden", type: "owns_brand" },

    // ===== SAPUTO → BRANDS (US cheese brands) =====
    { source: "saputo", target: "b_stella", type: "owns_brand" },
    { source: "saputo", target: "b_frigo", type: "owns_brand" },
    { source: "saputo", target: "b_treasurecave", type: "owns_brand" },
    { source: "saputo", target: "b_montchevre", type: "owns_brand" },

    // ===== MEDIA: COMCAST → NBCU → BRANDS =====
    { source: "comcast", target: "nbcuniversal", type: "subsidiary" },
    { source: "nbcuniversal", target: "m_nbc", type: "owns_brand" },
    { source: "nbcuniversal", target: "m_msnbc", type: "owns_brand" },
    { source: "nbcuniversal", target: "m_cnbc", type: "owns_brand" },
    { source: "nbcuniversal", target: "m_bravo", type: "owns_brand" },
    { source: "nbcuniversal", target: "m_usanetwork", type: "owns_brand" },
    { source: "nbcuniversal", target: "m_telemundo", type: "owns_brand" },
    { source: "nbcuniversal", target: "m_universalpics", type: "owns_brand" },
    { source: "nbcuniversal", target: "m_peacock", type: "owns_brand" },
    { source: "comcast", target: "m_sky", type: "owns_brand" },

    // ===== DISNEY → BRANDS =====
    { source: "disney", target: "m_abc", type: "owns_brand" },
    { source: "disney", target: "m_espn", type: "owns_brand" },
    { source: "disney", target: "m_disneyplus", type: "owns_brand" },
    { source: "disney", target: "m_hulu", type: "owns_brand" },
    { source: "disney", target: "m_marvel", type: "owns_brand" },
    { source: "disney", target: "m_lucasfilm", type: "owns_brand" },
    { source: "disney", target: "m_pixar", type: "owns_brand" },
    { source: "disney", target: "m_natgeo", type: "owns_brand" },
    { source: "disney", target: "m_fx", type: "owns_brand" },
    { source: "disney", target: "m_searchlight", type: "owns_brand" },
    { source: "disney", target: "m_20thcentury", type: "owns_brand" },

    // ===== WARNER BROS. DISCOVERY → BRANDS =====
    { source: "wbd", target: "m_cnn", type: "owns_brand" },
    { source: "wbd", target: "m_hbo", type: "owns_brand" },
    { source: "wbd", target: "m_tnt", type: "owns_brand" },
    { source: "wbd", target: "m_tbs", type: "owns_brand" },
    { source: "wbd", target: "m_cartoon", type: "owns_brand" },
    { source: "wbd", target: "m_discovery", type: "owns_brand" },
    { source: "wbd", target: "m_foodnetwork", type: "owns_brand" },
    { source: "wbd", target: "m_hgtv", type: "owns_brand" },
    { source: "wbd", target: "m_wbpics", type: "owns_brand" },
    { source: "wbd", target: "m_dcstudios", type: "owns_brand" },

    // ===== PARAMOUNT → BRANDS =====
    { source: "paramount", target: "m_cbs", type: "owns_brand" },
    { source: "paramount", target: "m_mtv", type: "owns_brand" },
    { source: "paramount", target: "m_comedycentral", type: "owns_brand" },
    { source: "paramount", target: "m_nick", type: "owns_brand" },
    { source: "paramount", target: "m_showtime", type: "owns_brand" },
    { source: "paramount", target: "m_parampics", type: "owns_brand" },
    { source: "paramount", target: "m_paramountplus", type: "owns_brand" },
    { source: "paramount", target: "m_pluto", type: "owns_brand" },

    // ===== FOX → BRANDS =====
    { source: "fox", target: "m_foxnews", type: "owns_brand" },
    { source: "fox", target: "m_foxsports", type: "owns_brand" },
    { source: "fox", target: "m_foxbroadcasting", type: "owns_brand" },
    { source: "fox", target: "m_foxbusiness", type: "owns_brand" },
    { source: "fox", target: "m_tubi", type: "owns_brand" },

    // ===== NEWS CORP → BRANDS =====
    { source: "newscorp", target: "m_wsj", type: "owns_brand" },
    { source: "newscorp", target: "m_nypost", type: "owns_brand" },
    { source: "newscorp", target: "m_dowjones", type: "owns_brand" },
    { source: "newscorp", target: "m_harpercollins", type: "owns_brand" },
    { source: "newscorp", target: "m_barrons", type: "owns_brand" },
    { source: "newscorp", target: "m_marketwatch", type: "owns_brand" },

    // ===== NYT CO → BRANDS =====
    { source: "nyt", target: "m_nytimes", type: "owns_brand" },
    { source: "nyt", target: "m_athletic", type: "owns_brand" },
    { source: "nyt", target: "m_wirecutter", type: "owns_brand" },

    // ===== GANNETT → BRANDS =====
    { source: "gannett", target: "m_usatoday", type: "owns_brand" },
    { source: "gannett", target: "m_local_papers", type: "owns_brand" },

    // ===== SINCLAIR / NEXSTAR → BRANDS =====
    { source: "sinclair", target: "m_sinclair_stations", type: "owns_brand" },
    { source: "nexstar", target: "m_nexstar_stations", type: "owns_brand" },
    { source: "nexstar", target: "m_thecw", type: "owns_brand" },
    { source: "nexstar", target: "m_newsnation", type: "owns_brand" },
    { source: "nexstar", target: "m_thehill", type: "owns_brand" },

    // ===== iHEART → BRANDS =====
    { source: "iheart", target: "m_iheartstations", type: "owns_brand" },
  ],
};

// Realty / land ownership snapshot.
// Acres are approximate, mostly in millions. Shares use the ERS 2012 ownership table
// baseline of ~2.260 billion acres so the "percent of America" math stays legible.
window.REALTY_DATA = {
  meta: {
    title: "Who Owns America",
    tagline: "Named landholders, companies, agencies, and ownership accounts.",
    searchPlaceholder: "Search owners (e.g. Weyerhaeuser, Kroenke, Malone, BLM)...",
    totalAcres: 2260,
    footnote: "Named private-owner rankings use 2026 Land Report reporting where available. Corporate timberland accounts use company disclosures and timberland-owner rankings. National context uses USDA ERS 2012 ownership data: private ~60%, federal ~28%, state/local ~8%, American Indian trust land just under 3%. Named private/corporate examples do not add up to the national private total.",
    sources: [
      { label: "USDA ERS Major Land Uses", url: "https://ers.usda.gov/sites/default/files/_laserfiche/publications/84880/EIB-178.pdf" },
      { label: "CRS Federal Land Ownership", url: "https://www.congress.gov/crs-product/R42346" },
      { label: "2026 Land Report 100", url: "https://landreport.com/the-land-report-unveils-americas-100-largest-landowners-for-2026" },
      { label: "Weyerhaeuser timberlands", url: "https://www.weyerhaeuser.com/company/our-businesses/timberlands/" },
      { label: "Forisk timberland rankings", url: "https://timberharvesting.com/weyerhaeuser-tops-forisk-timberlands-list/" },
    ],
  },
  nodes: [
    { id: "us_land", label: "U.S. land base", type: "land_base", acres: 2260, note: "Total U.S. land area baseline in the 2012 USDA ERS ownership table: about 2.260 billion acres." },

    { id: "private_land", label: "All private land (context)", type: "real_estate", acres: 1365, note: "Context bucket only: private land, excluding American Indian trust land, totaled more than 1.3 billion acres in the 2012 ERS ownership table." },
    { id: "federal_government", label: "Federal government", type: "public_owner", acres: 644, note: "The federal government owns approximately 28% of the U.S. land base, heavily concentrated in the West and Alaska." },
    { id: "state_local", label: "State + local governments", type: "public_owner", acres: 189, note: "State and local governments own land for forests, parks, wildlife areas, roads, schools, institutions, and other public purposes." },
    { id: "tribal_trust", label: "American Indian trust land", type: "public_owner", acres: 63, note: "Land managed by the Bureau of Indian Affairs in trust for tribes and individuals; beneficial ownership is held by tribes or individuals." },

    { id: "private_cropland", label: "Private cropland", type: "land_use", acres: 386 },
    { id: "private_pasture_range", label: "Private pasture + range", type: "land_use", acres: 415 },
    { id: "private_forest", label: "Private forestland", type: "land_use", acres: 363 },
    { id: "private_other", label: "Private special / urban / misc.", type: "land_use", acres: 190, note: "Includes private special-use, urban, rural residential, and miscellaneous land categories in the ERS table." },

    { id: "blm", label: "Bureau of Land Management", type: "agency", acres: 244.4 },
    { id: "forest_service", label: "U.S. Forest Service", type: "agency", acres: 192.9 },
    { id: "fish_wildlife", label: "Fish & Wildlife Service", type: "agency", acres: 89.2 },
    { id: "national_parks", label: "National Park Service", type: "agency", acres: 79.9 },
    { id: "other_federal", label: "Other federal agencies", type: "agency", acres: 37.6, note: "Residual against the ERS federal total; agency datasets vary by year and definition." },

    { id: "weyerhaeuser", label: "Weyerhaeuser Co.", type: "private_owner", acres: 10.4, note: "Public timberland REIT; company disclosures describe roughly 10.4 million U.S. acres owned or controlled." },
    { id: "kroenke", label: "Stan Kroenke / Kroenke Ranches", type: "private_owner", acres: 2.7, note: "Reported by Land Report as America's largest private landowner in 2026 after the Singleton Ranches purchase." },
    { id: "emmerson", label: "Emmerson family / Sierra Pacific", type: "private_owner", acres: 2.44, note: "Sierra Pacific Industries timberland holdings in California, Oregon, and Washington." },
    { id: "green_diamond", label: "Green Diamond / Reed family", type: "private_owner", acres: 2.24, note: "Large private timberland account associated with the Reed family and Green Diamond Resource Company." },
    { id: "john_malone", label: "John Malone", type: "private_owner", acres: 2.2, note: "Liberty Media chairman emeritus; long-running top private landowner." },
    { id: "potlatchdeltic", label: "PotlatchDeltic", type: "private_owner", acres: 2.12, note: "Public timberland REIT; major U.S. timberland owner." },
    { id: "rayonier", label: "Rayonier", type: "private_owner", acres: 2.06, note: "Public timberland REIT with U.S. timberland holdings." },
    { id: "ted_turner", label: "Ted Turner / Turner Enterprises", type: "private_owner", acres: 2.0, note: "Private ranch and conservation land portfolio across several U.S. states." },
    { id: "reed_family", label: "Reed family legacy holdings", type: "private_owner", acres: 1.66, note: "Land Report private-landowner ranking example; related timberland interests overlap with Green Diamond reporting depending on source." },
    { id: "bill_gates_farmland", label: "Bill Gates farmland", type: "private_owner", acres: 0.269, note: "Often cited as the largest private U.S. farmland owner; this is farmland acreage, not total U.S. landholding rank." },
  ],
  links: [
    { source: "us_land", target: "private_land", type: "land_share", pct: 60.4 },
    { source: "us_land", target: "federal_government", type: "land_share", pct: 28.5 },
    { source: "us_land", target: "state_local", type: "land_share", pct: 8.4 },
    { source: "us_land", target: "tribal_trust", type: "land_share", pct: 2.8 },

    { source: "private_land", target: "private_cropland", type: "land_share", pct: 28.5 },
    { source: "private_land", target: "private_pasture_range", type: "land_share", pct: 30.6 },
    { source: "private_land", target: "private_forest", type: "land_share", pct: 26.8 },
    { source: "private_land", target: "private_other", type: "land_share", pct: 14.0 },

    { source: "federal_government", target: "blm", type: "land_share", pct: 37.9 },
    { source: "federal_government", target: "forest_service", type: "land_share", pct: 29.9 },
    { source: "federal_government", target: "fish_wildlife", type: "land_share", pct: 13.9 },
    { source: "federal_government", target: "national_parks", type: "land_share", pct: 12.4 },
    { source: "federal_government", target: "other_federal", type: "land_share", pct: 5.8 },

    { source: "us_land", target: "weyerhaeuser", type: "example" },
    { source: "us_land", target: "kroenke", type: "example" },
    { source: "us_land", target: "emmerson", type: "example" },
    { source: "us_land", target: "green_diamond", type: "example" },
    { source: "us_land", target: "john_malone", type: "example" },
    { source: "us_land", target: "potlatchdeltic", type: "example" },
    { source: "us_land", target: "rayonier", type: "example" },
    { source: "us_land", target: "ted_turner", type: "example" },
    { source: "us_land", target: "reed_family", type: "example" },
    { source: "us_land", target: "bill_gates_farmland", type: "example" },
  ],
};
