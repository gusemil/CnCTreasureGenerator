"use strict";

// Specific weapon types from the Castles & Crusades Players Handbook weapon tables (pp. 100-101).
// Some treasure tables only say "Bow", "Sword" or "Pole arm" and leave the exact type to the Castle Keeper.
// With rollTypes on (the default), the type is rolled here instead, each type with an equal chance.
//
// cost is the handbook price in gp. Extraordinary (expert) weapons are worth 10x the handbook price,
// the same ratio as every fixed price on the Expert Weapons table (Battle Axe 10 gp -> 100 gp etc.).

const CK_CHOICE_TEXT = "Type is Castle Keeper's Choice. Value varies";
const EXPERT_VALUE_MULTIPLIER = 10;

const WeaponTypes = {
    // Set from the page option for every roll (TreasureGenerator.roll)
    rollTypes: true,

    types: {
        "Bow": [
            { name: "Long Bow", cost: 75 },
            { name: "Composite Long Bow", cost: 100 },
            { name: "Short Bow", cost: 30 },
            { name: "Composite Short Bow", cost: 75 },
        ],
        "Crossbow": [
            { name: "Light Crossbow", cost: 35 },
            { name: "Heavy Crossbow", cost: 50 },
            { name: "Hand Crossbow", cost: 100 },
        ],
        "Flail": [
            { name: "Light Flail", cost: 8 },
            { name: "Heavy Flail", cost: 15 },
        ],
        "Hammer": [
            { name: "Light Hammer", cost: 1 },
            { name: "War Hammer", cost: 6 },
        ],
        "Lance": [
            { name: "Light Lance", cost: 6 },
            { name: "Heavy Lance", cost: 10 },
        ],
        "Mace": [
            { name: "Light Mace", cost: 5 },
            { name: "Heavy Mace", cost: 12 },
            { name: "Large Mace", cost: 25 },
        ],
        "Spear": [
            { name: "Spear", cost: 1 },
            { name: "Long Spear", cost: 5 },
            { name: "Wolf Spear", cost: 3 },
        ],
        "Sword": [
            { name: "Bastard Sword", cost: 25 },
            { name: "Broad Sword", cost: 12 },
            { name: "Falchion", cost: 40 },
            { name: "Flamberg", cost: 75 },
            { name: "Hook Sword", cost: 25 },
            { name: "Long Sword", cost: 15 },
            { name: "Nine-Ring Broad Sword", cost: 30 },
            { name: "Rapier", cost: 20 },
            { name: "Scimitar", cost: 15 },
            { name: "Great Scimitar", cost: 55 },
            { name: "Short Sword", cost: 10 },
            { name: "Two-Handed Sword", cost: 30 },
        ],
        // Magic weapon tables (4.3A/4.3D) name some types only as a group
        "Broad Sword, Falchion": [
            { name: "Broad Sword", cost: 12 },
            { name: "Falchion", cost: 40 },
        ],
        "Short Sword, Scimitar, Rapier": [
            { name: "Short Sword", cost: 10 },
            { name: "Scimitar", cost: 15 },
            { name: "Rapier", cost: 20 },
        ],
        // Handbook weapons marked as pole arms, minus the ones with their own line on Table 4.3D
        // (Bardiche, Crowbill/Lucerne Hammer, Halberd, Spear, Trident)
        "Pole arm": [
            { name: "Bec de Corbin", cost: 12 },
            { name: "Bill", cost: 12 },
            { name: "Fauchard", cost: 6 },
            { name: "Fauchard Fork", cost: 15 },
            { name: "Military Fork", cost: 10 },
            { name: "Glaive", cost: 8 },
            { name: "Glaive Guisarme", cost: 15 },
            { name: "Guisarme", cost: 10 },
            { name: "Hafted Hook", cost: 5 },
            { name: "Partisan", cost: 10 },
            { name: "Pike", cost: 5 },
            { name: "Ranseur", cost: 8 },
            { name: "Sleeve Tangler", cost: 100 },
            { name: "Voulge", cost: 8 },
        ],
    },

    // Rolls a specific type for a generic weapon name, or returns null if the option is off or the
    // name is already specific
    rollType(genericName) {
        const options = WeaponTypes.rollTypes ? WeaponTypes.types[genericName] : null;
        if (!options) return null;
        const roll = rollDie(options.length);
        const type = options[roll - 1];
        log("Rolled " + roll + " on d" + options.length + " for " + genericName + " type: " + type.name);
        return type;
    },

    // Name to show for a magic weapon: the rolled type, or the table's own text if not rolled
    resolveName(genericName) {
        const type = WeaponTypes.rollType(genericName);
        return type ? type.name : genericName;
    },

    // subRoll for Expert Weapons table entries without a fixed type
    rollExpertType(item) {
        const type = WeaponTypes.rollType(item.name);
        if (!type) return;
        item.name = type.name;
        item.gp = type.cost * EXPERT_VALUE_MULTIPLIER;
        item.description = "";
    },
};
