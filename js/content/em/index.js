// Junta todos os ficheiros do banco de Estudo do Meio.
import { ITENS as A } from './banco-corpo-saude.js';
import { ITENS as B } from './banco-animais-plantas.js';
import { ITENS as C } from './banco-natureza-ambiente.js';
import { ITENS as D } from './banco-familia-tempo.js';
import { ITENS as E } from './banco-portugal-materiais.js';

export const BANCO = [...A, ...B, ...C, ...D, ...E];
