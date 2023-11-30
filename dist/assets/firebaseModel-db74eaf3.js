import{r as u,i as o,g as a,a as f,s as c,b as p}from"./teacherFirebase-90c935f0.js";import h from"./firebaseConfig-b9f8f5ee.js";import{getMenuDetails as b}from"./dishSource-b24cee98.js";import"./mockFirebase-6a3b34c6.js";import"./index-d9931b9d.js";import"./shim-0b902144.js";import"./util-5a37cce3.js";import"./filesToTest-fb293114.js";import"./preload-helper-cf010ec4.js";import"./apiConfig-38ba7198.js";var m="firebase",A="9.23.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */u(m,A,"app");const C=o(h),D=a(C),g="dinnerModel44",n=f(D,g);function v(e){function r(t){return t.id}function s(t,i){return t-i}return{numberOfGuests:e.numberOfGuests,dishes:e.dishes.map(r).sort(s),currentDish:e.currentDish}}function B(e,r){if(!e)return r.numberOfGuests=2,Promise.resolve(r);r.setNumberOfGuests(e?.numberOfGuests||2),r.setCurrentDish(e?.currentDish);function s(t){r.dishes=t}return b(e.dishes??[]).then(s)}function G(e){if(e.ready)return c(n,v(e))}function O(e){e.ready=!1;function r(t){return B(t.val(),e)}function s(){e.ready=!0}return p(n).then(r).then(s)}function I(e,r){O(e);function s(){return[e.numberOfGuests,e.dishes,e.currentDish]}function t(){return G(e)}r(s,t)}export{I as default,v as modelToPersistence,B as persistenceToModel,O as readFromFirebase,G as saveToFirebase};
