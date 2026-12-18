import {draftText,characterReviewError,crewReviewError} from './preparation-data.mjs';
import { GENERATOR_VERSION, RULES_VERSION } from './release.mjs';
import { languageDirective, pluginLocalizationPolicy, optionNames } from './language.mjs';
import { characterText, validateCharacterDocument } from './character.mjs';
import { createProfile, profileIds } from './profile.mjs';
import { pluginProfileText, pluginChoiceText, presentationContext } from './plugin-profile.mjs';
import { buildCompactPackage, defaults, groups, selectOptions, diceText } from './generator.mjs';
import {worldText,worldRules} from './worlds.mjs';
import {openingEnabled,resolveOpening,openingText} from './opening.mjs';

export const PLUGIN = Object.freeze({
  name: 'Open Game Master',
  version: RULES_VERSION,
  url: 'https://chatgpt.com/plugins/plugins_6ad5185c00f481918c6b29c904cfab37',
});

export const outputModes = [
  { id: 'plugin', label: 'Plugin-Startpaket' },
  { id: 'compact', label: 'Projektprompt · eingefrorene Regelbasis 0.5' },
];

export function buildPluginPackage(config = defaults, character=null) {
  checkPrepared(config, character);
  if(config.crewBrief)throw new Error('Bitte die Crew als strukturiertes JSON neu importieren.');
  const review=characterReviewError(config)||crewReviewError(config,character);if(review)throw new Error(review);
  const selected = selectOptions(config);
  const profile = createProfile(config);
  const opening = resolveOpening(config);
  const projectInstructions = [
    languageDirective, pluginLocalizationPolicy,
    `Generator version: ${GENERATOR_VERSION}. Expected rules version: ${PLUGIN.version}.`,
    `This project contains one solo RPG run with the explicitly selected plugin "${PLUGIN.name}", rules version ${PLUGIN.version}.`,
    'Use its GM instructions and references together with my confirmed setting and play options from the first message. Apply tone, world depiction and adventure scope as separate choices; player control of their character does not prevent the world or opponents from initiating consequential action.',
    'I control my character; you control the world and consequences. Preserve confirmed facts, the starting sheet and agreed deviations. Adopt another rules version only at my explicit request.',
    'New chat = new run unless I provide a save. Never claim unavailable memory, storage or file access.',
    'If the plugin or a required reference is inaccessible, say so before applying dependent rules.',
  ].join('\n');

  const startMessage = [
    languageDirective,
    `Generator version: ${GENERATOR_VERSION}. Expected rules version: ${PLUGIN.version}.`,
    `New solo run with "${PLUGIN.name}", rules version ${PLUGIN.version}.`,
    'Read the GM skill and “Adventure and World” first; use the same conflict preparation for the opening and later adventures. At every consequential goal outcome, settle EXP and independent world rewards with “Development and Saves” in the same response; immediately offer unlocked improvements. Campaign continuation does not enlarge the selected adventure scope. Use the skill’s 250-word standard limit and defined exceptions. Mention access problems only; begin without a loading report.',
    'Apply the selected profile and confirmed sheet throughout this run. Explicit choices replace the plugin fallback values; world adaptations replace conflicting template suggestions.',
    pluginProfileText(profile, selected, groups),
    ...groups.filter(group=>!profileIds.includes(group.id) && !(character && group.id==='creation')).map(group => `${optionNames[group.id]}: ${pluginChoiceText(group.id,selected[group.id])}`),
    diceText(config) || 'Extra dice: none. Use fixed base damage; attribute checks remain D20.',
    'Healing spell effect dice are required by Checks and Combat and are independent of optional damage dice.',
    openingText(opening),
    config.crewDocument&&`SEPARATE CREW SPECIFICATIONS\n${draftText(config.crewDocument,'crew')}\n\nThese player-adopted crew facts supplement the world, not the main character sheet. Preserve each person's independent role, affiliation and starting whereabouts. Do not require every member to accompany the hero, override selected companion availability, or grant extra player actions. Clarify consequential conflicts with the profile or confirmed character before play.`,
    ...(character ? [characterText(character), 'Use this confirmed sheet as the starting state and begin the adventure according to the profile.'] : ['Follow the selected character creation method, confirm the draft, then begin the adventure. Ask only for information essential to starting.']),
  ].filter(Boolean).join('\n\n');

  return {
    mode: 'plugin', profile, opening, projectInstructions, startMessage,
    downloadName: 'plugin-startpaket.md',
    downloadText: [
      `# Start package · ${PLUGIN.name}`, `Generator version: ${GENERATOR_VERSION}`, `Rules version: ${PLUGIN.version}`,
      `Plugin: ${PLUGIN.url}`,
      'Private test installation: this link does not grant access to other accounts or install the plugin.',
      '## 1. Project instructions', projectInstructions,
      '## 2. First chat message',
      'Select the plugin in the first game chat, then send the complete first message.',
      startMessage,
    ].join('\n\n'),
  };
}

function checkPrepared(config, character) {
  if(config.characterSource!==undefined && !['chat','prepared'].includes(config.characterSource)) throw new Error('Ungültige Charakterquelle.');
  if(config.characterSource==='prepared' && !character) throw new Error('Bitte den vorbereiteten Bogen ausfüllen oder importieren und bestätigen.');
  if(character) {
    const errors=validateCharacterDocument(character);
    if(errors.length) throw new Error('Charakterbogen noch unvollständig: '+errors[0]);
    if(!character.confirmed) throw new Error('Bitte den Charakterbogen nach Prüfung ausdrücklich bestätigen.');
  }
}
export function worldForCharacter(config=defaults) {
 selectOptions(config);
 const world=createProfile(config).world;
 return [worldText(world),worldRules(world,{legacy:false}),presentationContext(config), config.wishes?.trim() && 'User wishes and exclusions: '+config.wishes.trim()].filter(Boolean).join('\n\n');
}
export function buildOutput(config = defaults, mode = 'plugin', character=null) {
  if (!outputModes.some(option => option.id === mode)) throw new Error('Ungültiger Ausgabemodus');
  checkPrepared(config,character);
  if (mode === 'plugin') return buildPluginPackage(config,character);
  if(openingEnabled(config))throw new Error('Der Ausgangsimpuls ist nur im Plugin-Startpaket verfügbar.');
  const output = buildCompactPackage(config,{prepared:!!character});
  const startMessage=[output.startMessage, ...(character ? [characterText(character),'Use this confirmed sheet as the starting state and begin the adventure according to the profile.'] : [])].filter(Boolean).join('\n\n');
  return {...output, startMessage, downloadName:'projekt-startpaket.md', downloadText:['# Project start package', '## 1. Project instructions', output.projectInstructions, ...(startMessage ? ['## 2. First chat message', startMessage] : [])].join('\n\n')};
}
