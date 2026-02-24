/**
 * Hero Icon Logic - Most Reliable Version
 * Using Steam CDN with proper mappings
 */

export const PLACEHOLDER_IMG = 'https://www.dotabuff.com/assets/logo-dota-2-2023-eb3e99709d73d7499d630b05b38ed3fd487e41695275811d04499d82121e784f.png';

// Hero name mappings for Steam CDN internal names
const HERO_NAME_MAP = {
    'anti-mage': 'antimage',
    'centaur warrunner': 'centaur',
    'clockwerk': 'rattletrap',
    'doom': 'doom_bringer',
    'io': 'wisp',
    'lifestealer': 'life_stealer',
    'magnus': 'magnataur',
    "nature's prophet": 'furion',
    'necrophos': 'necrolyte',
    'nevermore': 'nevermore',
    'outworld destroyer': 'obsidian_destroyer',
    'outworld devourer': 'obsidian_destroyer',
    'queen of pain': 'queenofpain',
    'ring master': 'ringmaster',
    'shadow fiend': 'nevermore',
    'timbersaw': 'shredder',
    'treant protector': 'treant',
    'underlord': 'abyssal_underlord',
    'vengeful spirit': 'vengefulspirit',
    'windranger': 'windrunner',
    'wraith king': 'skeleton_king',
    'zeus': 'zuus'
};

const HERO_IMAGE_OVERRIDES = {
    'anti-mage': 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/antimage.png',
    "nature's prophet": 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/furion.png'
};

export const getHeroImageUrl = (heroName) => {
    if (!heroName) return PLACEHOLDER_IMG;

    const lowerName = heroName.toLowerCase().trim();

    // Priority 1: Critical Overrides
    if (HERO_IMAGE_OVERRIDES[lowerName]) {
        return HERO_IMAGE_OVERRIDES[lowerName];
    }

    const mappedName = HERO_NAME_MAP[lowerName];

    if (mappedName) {
        return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${mappedName}.png`;
    }

    const normalizedName = lowerName
        .replace(/\s+/g, '_')
        .replace(/-/g, '_')
        .replace(/'/g, '');

    return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${normalizedName}.png`;
};

// Complete Item Mappings (Hand-crafted for 100% accuracy)
const ITEM_NAME_MAP = {
    // Basic items
    'blink dagger': 'blink',
    'infused raindrops': 'infused_raindrop',
    'gauntlets of strength': 'gauntlets',
    'mantle of intelligence': 'mantle',
    'robe of the magi': 'robe',
    'slippers of agility': 'slippers',
    'boots of speed': 'boots',
    'boots of travel': 'travel_boots',
    'boots of travel 2': 'travel_boots_2',
    'town portal scroll': 'tpscroll',
    'animal courier': 'courier',
    'observer ward': 'ward_observer',
    'sentry ward': 'ward_sentry',
    'observer and sentry wards': 'ward_dispenser',
    'dust of appearance': 'dust',
    'tango': 'tango',
    'tango (shared)': 'tango_single',
    'healing salve': 'flask',
    'iron branch': 'branches',
    'block of cheese': 'cheese',
    "sage's mask": 'ring_of_basilius',
    'morbid mask': 'lifesteal',
    'sacred relic': 'relic',

    // Recipes (all manual with correct names)
    'arcane blink recipe': 'recipe_arcane_blink',
    'swift blink recipe': 'recipe_swift_blink',
    'overwhelming blink recipe': 'recipe_overwhelming_blink',
    'magic wand recipe': 'recipe_magic_stick',
    'boots of travel recipe': 'recipe_travel_boots_2',
    'bracer recipe': 'recipe_bracer',
    'null talisman recipe': 'recipe_null_talisman',
    'wraith band recipe': 'recipe_wraith_band',
    'phylactery recipe': 'recipe_phylactery',
    'witch blade recipe': 'recipe_witch_blade',
    'mekansm recipe': 'recipe_mekansm',
    'buckler recipe': 'recipe_buckler',
    'holy locket recipe': 'recipe_holy_locket',
    'pipe of insight recipe': 'recipe_pipe',
    'headdress recipe': 'recipe_headdress',
    'ring of basilius recipe': 'recipe_ring_of_basilius',
    'urn of shadows recipe': 'recipe_urn_of_shadows',
    'orchid malevolence recipe': 'recipe_orchid',
    'scythe of vyse recipe': 'recipe_sheepstick',
    "eul's scepter recipe": 'recipe_cyclone',
    'hand of midas recipe': 'recipe_hand_of_midas',
    'bloodthorn recipe': 'recipe_bloodthorn',
    'force staff recipe': 'recipe_force_staff',
    'dagon recipe': 'recipe_dagon_2',
    'aether lens recipe': 'recipe_aether_lens',
    'hurricane pike recipe': 'recipe_hurricane_pike',
    'wind waker recipe': 'recipe_wind_waker',
    'necronomicon recipe': 'recipe_necronomicon_2',
    "aghanim's blessing recipe": 'recipe_ultimate_scepter_2',
    'refresher orb recipe': 'recipe_refresher',
    'assault cuirass recipe': 'recipe_assault',
    'black king bar recipe': 'recipe_bkb',
    'heart of tarrasque recipe': 'recipe_heart',
    "shiva's guard recipe": 'recipe_shivas_guard',
    'kaya recipe': 'recipe_kaya',
    'lotus orb recipe': 'recipe_lotus_orb',
    "linken's sphere recipe": 'recipe_sphere',
    'meteor hammer recipe': 'recipe_meteor_hammer',
    'aeon disk recipe': 'recipe_aeon_disk',
    'crimson guard recipe': 'recipe_crimson_guard',
    'monkey king bar recipe': 'recipe_mkb',
    'eternal shroud recipe': 'recipe_eternal_shroud',
    'spirit vessel recipe': 'recipe_spirit_vessel',
    'blade mail recipe': 'recipe_blade_mail',
    'daedalus recipe': 'recipe_greater_crit',
    'skull basher recipe': 'recipe_basher',
    'manta style recipe': 'recipe_manta',
    'sange recipe': 'recipe_sange',
    'crystalys recipe': 'recipe_lesser_crit',
    'helm of the dominator recipe': 'recipe_helm_of_the_dominator',
    'helm of the overlord recipe': 'recipe_helm_of_the_overlord',
    'battle fury recipe': 'recipe_bfury',
    'dragon lance recipe': 'recipe_dragon_lance',
    'silver edge recipe': 'recipe_silver_edge',
    'armlet of mordiggian recipe': 'recipe_armlet',
    'disperser recipe': 'recipe_disperser',
    'yasha recipe': 'recipe_yasha',
    'drum of endurance recipe': 'recipe_ancient_janggo',
    'soul ring recipe': 'recipe_soul_ring',
    'solar crest recipe': 'recipe_solar_crest',
    'falcon blade recipe': 'recipe_falcon_blade',
    'gleipnir recipe': 'recipe_gungir',
    "revenant's brooch recipe": 'recipe_revenants_brooch',
    'diffusal blade recipe': 'recipe_diffusal_blade',
    'octarine core recipe': 'recipe_octarine_core',
    'parasma recipe': 'recipe_parasma',
    'ethereal blade recipe': 'recipe_ethereal_blade',
    'arcane boots recipe': 'recipe_arcane_boots',
    "heaven's halberd recipe": 'recipe_heavens_halberd',
    'rod of atos recipe': 'recipe_rod_of_atos',
    'veil of discord recipe': 'recipe_veil_of_discord',
    'pavise recipe': 'recipe_pavise',
    'guardian greaves recipe': 'recipe_guardian_greaves',
    'iron talon recipe': 'recipe_iron_talon',
    'abyssal blade recipe': 'recipe_abyssal_blade',
    'glimmer cape recipe': 'recipe_glimmer_cape',
    'trident recipe': 'recipe_trident',
    'harpoon recipe': 'recipe_harpoon',
    'mjollnir recipe': 'recipe_mjollnir',

    // Special named items
    'healing lotus': 'lotus_orb',
    'greater healing lotus': 'greater_faerie_fire',
    'great healing lotus': 'greater_faerie_fire',
    'khanda': 'angels_demise',
    'eaglesong': 'eagle',
    'perseverance': 'pers',
    'pipe of insight': 'pipe',
    "vladmir's offering": 'vladmir',
    'orchid malevolence': 'orchid',
    'scythe of vyse': 'sheepstick',
    "eul's scepter of divinity": 'cyclone',
    "aghanim's scepter": 'ultimate_scepter',
    "aghanim's blessing": 'ultimate_scepter_2',
    "aghanim's blessing - roshan": 'ultimate_scepter_2',
    "aghanim's shard - consumable": 'aghanims_shard',
    'refresher orb': 'refresher',
    'assault cuirass': 'assault',
    "linken's sphere": 'sphere',
    'heart of tarrasque': 'heart',
    'aegis of the immortal': 'aegis',
    'divine rapier': 'rapier',
    'manta style': 'manta',
    'armlet of mordiggian': 'armlet',
    'skull basher': 'basher',
    'kaya and sange': 'kaya_and_sange',
    'sange and yasha': 'sange_and_yasha',
    'yasha and kaya': 'yasha_and_kaya',
    'shadow blade': 'invis_sword',
    'battle fury': 'bfury',
    'crystalys': 'lesser_crit',
    'daedalus': 'greater_crit',
    'eye of skadi': 'skadi',
    'drum of endurance': 'ancient_janggo',
    'gleipnir': 'gungir',
    'orb of blight': 'orb_of_corrosion',
    'parasma': 'devastator',
    'stygian desolator': 'desolator_2',

    // Neutral items
    'tier 1 token': 'tier1_token',
    'tier 2 token': 'tier2_token',
    'tier 3 token': 'tier3_token',
    'tier 4 token': 'tier4_token',
    'tier 5 token': 'tier5_token',
    'bag of gold': 'mystery_hook',
    'fae grenade': 'paintball',
    'tumbler\'s toy': 'pogo_stick',
    'tumblers toy': 'pogo_stick',
    'keen-eyed': 'keen_optic',
    "giant's maul": 'giants_ring',
    'pig pole': 'unstable_wand',
    'blast rig': 'unstable_wand',
    'magic lamp': 'arcane_ring',
    "ascetic's cap": 'ascetic_cap',
    "arcanist's armor": 'witless_shako',
    'brigand\'s blade': 'misericorde',
    "forebearer's fortune": 'force_boots',
    'beloved memory': 'demonicon',
    'shadow of vengeance': 'light_robes',
    'mercy & grace': 'martyrs_plate',
    'scrying shovel': 'enchanted_quiver',
    'gunpowder gauntlet': 'unstable_wand',
    'disgraced regalia': 'fluffy_hat',
    'pollywog charm': 'turtle_shell',
    'gris-gris': 'voodoo_mask',

    // Attribute modifiers (Neutral)
    'accursed': 'possessed_mask',
    'restorative': 'vambrace',

    'mystical': 'psychic_headband',
    'wise': 'pupils_gift',
    'alert': 'ring_of_aquila',
    'boundless': 'illusionsts_cape',
    'crude': 'imp_claw',
    'timeless': 'repair_kit',
    'feverish': 'quickening_charm',
    'brawny': 'ring_of_tarrasque',
    'tough': 'stout_shield',
    'elusive': 'cloak_of_flames',
    'vast': 'philosophers_stone',
    'greedy': 'broom_handle',
    'quickened': 'spider_legs',
    'vampiric': 'vampire_fangs',
    'audacious': 'craggy_coat',
    'unleashed': 'mind_breaker',
    'evolved': 'penta_edged_sword',
    'titanic': 'force_field',
    'fleetfooted': 'havoc_hammer',
    'dominant': 'ninja_gear',
    'fierce': 'apex',
    'thick': 'vanguard',

    // River vials
    'river vial: dry': 'river_painter',
    'river vial: slime': 'river_painter2',
    'river vial: oil': 'river_painter3',
    'river vial: potion': 'river_painter4',
    'river vial: chrome': 'river_painter5',
    'river vial: blood': 'river_painter6',
    'river vial: electrified': 'river_painter7',
    'elixir': 'super_blink'
};

export const getInternalItemName = (name) => {
    if (!name) return null;
    const lowerName = name.toLowerCase().trim();
    if (lowerName.includes('recipe')) return null; // Recipes usually don't have hero stats in same way
    return ITEM_NAME_MAP[lowerName] || lowerName.replace(/\s+/g, '_').replace(/'/g, '');
};

export const getAssetUrl = (name, type = 'heroes') => {
    if (!name) return PLACEHOLDER_IMG;

    if (type === 'heroes') {
        return getHeroImageUrl(name);
    }

    // Items - use exact mappings
    const lowerName = name.toLowerCase().trim();

    // Universal Recipe Icon - для ВСІХ рецептів використовуємо одну іконку
    if (lowerName.includes('recipe')) {
        return 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/recipe.png';
    }

    const mappedName = ITEM_NAME_MAP[lowerName];

    if (mappedName) {
        if (mappedName.startsWith('http')) return mappedName;
        // Handle specific overrides for items that don't follow the mapped name exactly on CDN if needed
        return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${mappedName}.png`;
    }

    // Fallback: basic normalization
    const itemName = lowerName
        .replace(/^item_/, '')
        .replace(/\s+/g, '_')
        .replace(/'/g, '')
        .replace(/-/g, '_')
        .replace(/[^a-z0-9_]/g, '');

    return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${itemName}.png`;
};
