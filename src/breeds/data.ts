/**
 * Every authored breed. `npm run build` checks this list and writes
 * `data.json`. The local UI adds a breed here when you save a ChatGPT record.
 */

import type { Breed } from "../schema/breed.types";
import { berger_blanc_suisse } from "./berger_blanc_suisse";
import { braque_francais_gascogne } from "./braque_francais_gascogne";
import { eurasier } from "./eurasier";
import { glen_of_imaal_terrier } from "./glen_of_imaal_terrier";
import { great_pyrenees } from "./great_pyrenees";
import { hokkaido_ken } from "./hokkaido_ken";
import { italian_greyhound } from "./italian_greyhound";
import { pharaoh_hound } from "./pharaoh_hound";
import { russian_toy } from "./russian_toy";
import { schweizer_laufhund } from "./schweizer_laufhund";
import { slovak_cuvac } from "./slovak_cuvac";
import { staffordshire_bull_terrier } from "./staffordshire_bull_terrier";
import { wirehaired_vizsla } from "./wirehaired_vizsla";
import { kromfohrlander } from "./kromfohrlander";
import { coton_de_tulear } from "./coton_de_tulear";
import { cirneco_dell_etna } from "./cirneco_dell_etna";
import { nova_scotia_duck_tolling_retriever } from "./nova_scotia_duck_tolling_retriever";
import { bloodhound } from "./bloodhound";
import { grand_anglo_francais_tricolore } from "./grand_anglo_francais_tricolore";
import { grand_anglo_francais_blanc_et_orange } from "./grand_anglo_francais_blanc_et_orange";
import { tornjak } from "./tornjak";
import { bullmastiff } from "./bullmastiff";
import { bucovina_shepherd_dog } from "./bucovina_shepherd_dog";
import { boykin_spaniel } from "./boykin_spaniel";
import { artois_hound } from "./artois_hound";
import { old_danish_pointer } from "./old_danish_pointer";
import { maremma_sheepdog } from "./maremma_sheepdog";
import { hovawart } from "./hovawart";
import { american_english_coonhound } from "./american_english_coonhound";
import { english_setter } from "./english_setter";
import { pyrenean_mastiff } from "./pyrenean_mastiff";
import { tibetan_terrier } from "./tibetan_terrier";  
import { blackmouth_cur } from "./blackmouth_cur";
import { german_rough_haired_pointer } from "./german_rough_haired_pointer";
import { tyrolean_hound } from "./tyrolean_hound";
import { bernese_mountain_dog } from "./bernese_mountain_dog";
import { brittany } from "./brittany";
import { great_dane } from "./great_dane";
import { gascon_saintongeois } from "./gascon_saintongeois";
import { alpine_dachsbracke } from "./alpine_dachsbracke";
import { parson_russell_terrier } from "./parson_russell_terrier";
import { german_shepherd_dog } from "./german_shepherd_dog";
import { drentse_patrijshond } from "./drentse_patrijshond";
import { stabyhoun } from "./stabyhoun";
import { lowchen } from "./lowchen";
import { collie_rough } from "./collie_rough";
import { japanese_chin } from "./japanese_chin";
import { petit_brabancon } from "./petit_brabancon";
import { dutch_smoushond } from "./dutch_smoushond";
import { dalmatian } from "./dalmatian";
import { samoyed } from "./samoyed";
import { jack_russell_terrier } from "./jack_russell_terrier";
import { american_cocker_spaniel } from "./american_cocker_spaniel";
import { canadian_eskimo_dog } from "./canadian_eskimo_dog";
import { scottish_deerhound } from "./scottish_deerhound";
import { skye_terrier } from "./skye_terrier";
import { yorkshire_terrier } from "./yorkshire_terrier";
import { basset_griffon_vendeen_petit } from "./basset_griffon_vendeen_petit";
import { gordon_setter } from "./gordon_setter";
import { afghan_hound } from "./afghan_hound";
import { chow_chow } from "./chow_chow";
import { airedale_terrier } from "./airedale_terrier";
import { doberman_pinscher } from "./doberman_pinscher";
import { welsh_terrier } from "./welsh_terrier";
import { finnish_hound } from "./finnish_hound";
import { aidi } from "./aidi";
import { puli } from "./puli";
import { portuguese_water_dog } from "./portuguese_water_dog";
import { chinese_crested_dog } from "./chinese_crested_dog";
import { griffon_bleu_de_gascogne } from "./griffon_bleu_de_gascogne";
import { braque_saint_germain } from "./braque_saint_germain";
import { schipperke } from "./schipperke";
import { braque_d_auvergne } from "./braque_d_auvergne";
import { english_toy_terrier_black_tan } from "./english_toy_terrier_black_tan";
import { clumber_spaniel } from "./clumber_spaniel";
import { broholmer } from "./broholmer";
import { manchester_terrier } from "./manchester_terrier";
import { spinone_italiano } from "./spinone_italiano";
import { mudi } from "./mudi";
import { rafeiro_do_alentejo } from "./rafeiro_do_alentejo";
import { polish_hound } from "./polish_hound";
import { icelandic_sheepdog } from "./icelandic_sheepdog";
import { old_english_sheepdog } from "./old_english_sheepdog";
import { saluki } from "./saluki";
import { grey_norwegian_elkhound } from "./grey_norwegian_elkhound";
import { ariegeois } from "./ariegeois";
import { lancashire_heeler } from "./lancashire_heeler";
import { german_spitz } from "./german_spitz";
import { shiba_inu } from "./shiba_inu";
import { belgian_shepherd_dog_malinois } from "./belgian_shepherd_dog_malinois";
import { bulldog } from "./bulldog";
import { schapendoes } from "./schapendoes";
import { toy_fox_terrier } from "./toy_fox_terrier";
import { sabueso_espanol } from "./sabueso_espanol";
import { american_akita } from "./american_akita";
import { golden_retriever } from "./golden_retriever";
import { bull_terrier } from "./bull_terrier";
import { austrian_pinscher } from "./austrian_pinscher";
import { swedish_lapphund } from "./swedish_lapphund";
import { lhasa_apso } from "./lhasa_apso";
import { papillon_and_phalene } from "./papillon_and_phalene";
import { chien_francais_tricolore } from "./chien_francais_tricolore";
import { shar_pei } from "./shar_pei";
import { kai_ken } from "./kai_ken";
import { german_longhaired_pointer } from "./german_longhaired_pointer";
import { ibizan_hound } from "./ibizan_hound";
import { black_norwegian_elkhound } from "./black_norwegian_elkhound";
import { australian_silky_terrier } from "./australian_silky_terrier";
import { american_bulldog } from "./american_bulldog";
import { cairn_terrier } from "./cairn_terrier";
import { kooikerhondje } from "./kooikerhondje";
import { norfolk_terrier } from "./norfolk_terrier";
import { central_asian_shepherd_dog } from "./central_asian_shepherd_dog";
import { drever } from "./drever";
import { perro_de_presa_mallorquin } from "./perro_de_presa_mallorquin";
import { epagneul_bleu_de_picardie } from "./epagneul_bleu_de_picardie";
import { posavac_hound } from "./posavac_hound";
import { beauceron } from "./beauceron";
import { berger_picard } from "./berger_picard";
import { podenco_canario } from "./podenco_canario";
import { sussex_spaniel } from "./sussex_spaniel";
import { cesky_fousek } from "./cesky_fousek";
import { bull_terrier_miniature } from "./bull_terrier_miniature";
import { akita_inu } from "./akita_inu";
import { schweizerischer_niederlaufhund } from "./schweizerischer_niederlaufhund";
import { boxer } from "./boxer";
import { pug } from "./pug";
import { segugio_italiano_a_pelo_forte } from "./segugio_italiano_a_pelo_forte";
import { kuvasz } from "./kuvasz";
import { schillerstovare } from "./schillerstovare";
import { american_staffordshire_terrier } from "./american_staffordshire_terrier";
import { beagle_harrier } from "./beagle_harrier";
import { treeing_walker_coonhound } from "./treeing_walker_coonhound";
import { segugio_italiano_a_pelo_raso } from "./segugio_italiano_a_pelo_raso";
import { cao_de_castro_laboreiro } from "./cao_de_castro_laboreiro";
import { american_eskimo_dog } from "./american_eskimo_dog";
import { finnish_spitz } from "./finnish_spitz";
import { transylvanian_hound } from "./transylvanian_hound";
import { hamiltonstovare } from "./hamiltonstovare";
import { basset_hound } from "./basset_hound";
import { greenland_dog } from "./greenland_dog";
import { estrela_mountain_dog } from "./estrela_mountain_dog";
import { west_highland_white_terrier } from "./west_highland_white_terrier";
import { patterdale_terrier } from "./patterdale_terrier";
import { istrian_coarse_haired_hound } from "./istrian_coarse_haired_hound";
import { appenzeller_sennenhund } from "./appenzeller_sennenhund";
import { azawakh } from "./azawakh";
import { english_cocker_spaniel } from "./english_cocker_spaniel";
import { danish_swedish_farmdog } from "./danish_swedish_farmdog";
import { griffon_bruxellois_80 } from "./griffon_bruxellois_80";
import { barbet } from "./barbet";
import { scottish_terrier } from "./scottish_terrier";
import { briard } from "./briard";
import { weimaraner } from "./weimaraner";
import { curly_coated_retriever } from "./curly_coated_retriever";
import { spanish_mastiff } from "./spanish_mastiff";
import { norrbottenspets } from "./norrbottenspets";
import { rhodesian_ridgeback } from "./rhodesian_ridgeback";
import { whippet } from "./whippet";
import { fox_terrier_smooth } from "./fox_terrier_smooth";
import { bolognese } from "./bolognese";
import { belgian_shepherd_dog_groenendael } from "./belgian_shepherd_dog_groenendael";
import { basset_bleu_de_gascogne } from "./basset_bleu_de_gascogne";
import { croatian_sheepdog } from "./croatian_sheepdog";
import { harrier } from "./harrier";
import { peruvian_hairless_dog } from "./peruvian_hairless_dog";
import { montenegrin_mountain_hound } from "./montenegrin_mountain_hound";
import { halden_hound } from "./halden_hound";
import { caucasian_shepherd_dog } from "./caucasian_shepherd_dog";
import { english_springer_spaniel } from "./english_springer_spaniel";
import { alaskan_malamute } from "./alaskan_malamute";
import { landseer } from "./landseer";
import { welsh_corgi_cardigan } from "./welsh_corgi_cardigan";
import { carpathian_shepherd_dog } from "./carpathian_shepherd_dog";
import { kerry_blue_terrier } from "./kerry_blue_terrier";
import { basset_griffon_vendeen_grand } from "./basset_griffon_vendeen_grand";
import { irish_water_spaniel } from "./irish_water_spaniel";
import { belgian_shepherd_dog_laekenois } from "./belgian_shepherd_dog_laekenois";
import { bouvier_des_flandres } from "./bouvier_des_flandres";
import { basset_fauve_de_bretagne } from "./basset_fauve_de_bretagne";
import { australian_cattle_dog } from "./australian_cattle_dog";
import { grand_anglo_francais_blanc_et_noir } from "./grand_anglo_francais_blanc_et_noir";
import { picardy_spaniel } from "./picardy_spaniel";
import { dogo_argentino } from "./dogo_argentino";
import { greater_swiss_mountain_dog } from "./greater_swiss_mountain_dog";
import { greyhound } from "./greyhound";
import { cane_corso } from "./cane_corso";
import { lagotto_romagnolo } from "./lagotto_romagnolo";
import { slovakian_rough_haired_pointer } from "./slovakian_rough_haired_pointer";
import { thai_bangkaew_dog } from "./thai_bangkaew_dog";
import { shih_tzu } from "./shih_tzu";
import { perro_de_presa_canario } from "./perro_de_presa_canario";
import { belgian_shepherd_dog_tervuren } from "./belgian_shepherd_dog_tervuren";
import { pekingese } from "./pekingese";
import { affenpinscher } from "./affenpinscher";
import { dachshund } from "./dachshund";
import { standard_schnauzer } from "./standard_schnauzer";
import { boston_terrier } from "./boston_terrier";
import { saarlooswolfhond } from "./saarlooswolfhond";
import { welsh_springer_spaniel } from "./welsh_springer_spaniel";
import { french_spaniel } from "./french_spaniel";
import { lakeland_terrier } from "./lakeland_terrier";
import { portuguese_pointer } from "./portuguese_pointer";
import { uruguayan_cimarron } from "./uruguayan_cimarron";
import { west_siberian_laika } from "./west_siberian_laika";
import { japanese_spitz } from "./japanese_spitz";
import { cao_da_serra_de_aires } from "./cao_da_serra_de_aires";
import { shikoku_ken } from "./shikoku_ken";
import { american_hairless_terrier } from "./american_hairless_terrier";
import { fox_terrier_wire } from "./fox_terrier_wire";
import { polish_lowland_sheepdog } from "./polish_lowland_sheepdog";
import { south_russian_ovcharka } from "./south_russian_ovcharka";
import { border_collie } from "./border_collie";
import { pont_audemer_spaniel } from "./pont_audemer_spaniel";
import { jamthund } from "./jamthund";
import { bedlington_terrier } from "./bedlington_terrier";
import { thai_ridgeback } from "./thai_ridgeback";
import { german_shorthaired_pointer } from "./german_shorthaired_pointer";
import { galgo_espanol } from "./galgo_espanol";
import { chien_francais_blanc_et_noir } from "./chien_francais_blanc_et_noir";
import { poitevin } from "./poitevin";
import { miniature_schnauzer } from "./miniature_schnauzer";
import { pyrenean_sheepdog_longhaired } from "./pyrenean_sheepdog_longhaired";
import { polish_hunting_dog } from "./polish_hunting_dog";
import { volpino_italiano } from "./volpino_italiano";
import { wetterhoun } from "./wetterhoun";
import { labradoodle } from "./labradoodle";
import { komondor } from "./komondor";
import { cao_fila_de_sao_miguel } from "./cao_fila_de_sao_miguel";
import { anatolian_shepherd_dog } from "./anatolian_shepherd_dog";
import { soft_coated_wheaten_terrier } from "./soft_coated_wheaten_terrier";
import { plott_hound } from "./plott_hound";
import { bavarian_mountain_hound } from "./bavarian_mountain_hound";
import { sarplaninac } from "./sarplaninac";
import { catalan_sheepdog } from "./catalan_sheepdog";
import { serbian_hound } from "./serbian_hound";
import { styrian_coarse_haired_hound } from "./styrian_coarse_haired_hound";
import { keeshond } from "./keeshond";
import { east_siberian_laika } from "./east_siberian_laika";
import { basset_artesien_normand } from "./basset_artesien_normand";
import { irish_wolfhound } from "./irish_wolfhound";
import { burgos_pointer } from "./burgos_pointer";
import { billy } from "./billy";
import { newfoundland } from "./newfoundland";
import { australian_terrier } from "./australian_terrier";
import { austrian_black_and_tan_hound } from "./austrian_black_and_tan_hound";
import { cavalier_king_charles_spaniel } from "./cavalier_king_charles_spaniel";
import { taiwan_dog } from "./taiwan_dog";
import { smalandsstovare } from "./smalandsstovare";
import { griffon_fauve_de_bretagne } from "./griffon_fauve_de_bretagne";
import { st_bernard } from "./st_bernard";
import { griffon_nivernais } from "./griffon_nivernais";
import { carolina_dog } from "./carolina_dog";
import { kishu_ken } from "./kishu_ken";
import { leonberger } from "./leonberger";
import { braque_francais_pyrenees } from "./braque_francais_pyrenees";
import { poodle } from "./poodle";
import { karelian_bear_dog } from "./karelian_bear_dog";
import { lapponian_herder } from "./lapponian_herder";
import { australian_kelpie } from "./australian_kelpie";
import { borzoi } from "./borzoi";
import { japanese_terrier } from "./japanese_terrier";
import { fila_brasileiro } from "./fila_brasileiro";
import { field_spaniel } from "./field_spaniel";
import { pumi } from "./pumi";
import { rat_terrier } from "./rat_terrier";
import { pudelpointer } from "./pudelpointer";
import { miniature_pinscher } from "./miniature_pinscher";
import { ariege_pointer } from "./ariege_pointer";
import { munsterlander_small } from "./munsterlander_small";
import { american_foxhound } from "./american_foxhound";
import { chesapeake_bay_retriever } from "./chesapeake_bay_retriever";
import { dutch_shepherd_dog } from "./dutch_shepherd_dog";
import { norwegian_lundehund } from "./norwegian_lundehund";
import { chien_francais_blanc_et_orange } from "./chien_francais_blanc_et_orange";
import { polish_tatra_sheepdog } from "./polish_tatra_sheepdog";
import { german_wirehaired_pointer } from "./german_wirehaired_pointer";
import { labrador_retriever } from "./labrador_retriever";
import { rottweiler } from "./rottweiler";
import { porcelaine } from "./porcelaine";
import { pomeranian } from "./pomeranian";
import { bosnian_coarse_haired_hound } from "./bosnian_coarse_haired_hound";
import { american_pit_bull_terrier } from "./american_pit_bull_terrier";
import { hanover_hound } from "./hanover_hound";
import { irish_setter } from "./irish_setter";
import { brazilian_terrier } from "./brazilian_terrier";
import { hygenhund } from "./hygenhund";
import { australian_shepherd } from "./australian_shepherd";
import { czechoslovak_wolfdog } from "./czechoslovak_wolfdog";
import { cesky_terrier } from "./cesky_terrier";
import { otterhound } from "./otterhound";
import { russo_european_laika } from "./russo_european_laika";
import { border_terrier } from "./border_terrier";
import { redbone_coonhound } from "./redbone_coonhound";
import { anglo_francais_de_petite_venerie } from "./anglo_francais_de_petite_venerie";
import { korean_jindo } from "./korean_jindo";
import { welsh_corgi_pembroke } from "./welsh_corgi_pembroke";
import { bluetick_coonhound } from "./bluetick_coonhound";
import { havanese } from "./havanese";
import { bergamasco_shepherd } from "./bergamasco_shepherd";
import { american_water_spaniel } from "./american_water_spaniel";
import { jagdterrier } from "./jagdterrier";
import { vizsla } from "./vizsla";
import { tibetan_mastiff } from "./tibetan_mastiff";
import { slovensky_kopov } from "./slovensky_kopov";
import { english_mastiff } from "./english_mastiff";
import { bleu_de_gascogne_petit } from "./bleu_de_gascogne_petit";
import { dunker } from "./dunker";
import { portuguese_podengo } from "./portuguese_podengo";
import { collie_smooth } from "./collie_smooth";
import { deutsche_bracke } from "./deutsche_bracke";
import { catahoula_cur } from "./catahoula_cur";
import { dogue_de_bordeaux } from "./dogue_de_bordeaux";
import { german_spaniel } from "./german_spaniel";
import { tosa } from "./tosa";
import { giant_schnauzer } from "./giant_schnauzer";
import { german_pinscher } from "./german_pinscher";
import { norwich_terrier } from "./norwich_terrier";
import { westphalian_dachsbracke } from "./westphalian_dachsbracke";
import { greek_harehound } from "./greek_harehound";
import { maltese } from "./maltese";
import { bleu_de_gascogne_grand } from "./bleu_de_gascogne_grand";
import { goldendoodle } from "./goldendoodle";
import { alaskan_klee_kai } from "./alaskan_klee_kai";
import { olde_english_bulldogge } from "./olde_english_bulldogge";
import { basenji } from "./basenji";
import { briquet_griffon_vendeen } from "./briquet_griffon_vendeen";
import { bracco_italiano } from "./bracco_italiano";
import { polish_greyhound } from "./polish_greyhound";
import { canaan_dog } from "./canaan_dog";
import { wirehaired_pointing_griffon } from "./wirehaired_pointing_griffon";
import { tibetan_spaniel } from "./tibetan_spaniel";
import { spanish_water_dog } from "./spanish_water_dog";
import { serbian_tricolour_hound } from "./serbian_tricolour_hound";
import { bouvier_des_ardennes } from "./bouvier_des_ardennes";
import { boerboel } from "./boerboel";
import { flat_coated_retriever } from "./flat_coated_retriever";
import { norwegian_buhund } from "./norwegian_buhund";
import { braque_du_bourbonnais } from "./braque_du_bourbonnais";
import { munsterlander_large } from "./munsterlander_large";
import { irish_red_and_white_setter } from "./irish_red_and_white_setter";
import { siberian_husky } from "./siberian_husky";
import { chihuahua } from "./chihuahua";
import { neapolitan_mastiff } from "./neapolitan_mastiff";
import { french_bulldog } from "./french_bulldog";
import { grand_griffon_vendeen } from "./grand_griffon_vendeen";
import { bichon_frise } from "./bichon_frise";
import { black_russian_terrier } from "./black_russian_terrier";
import { finnish_lapphund } from "./finnish_lapphund";
import { sloughi } from "./sloughi";
import { pointer } from "./pointer";
import { karst_shepherd } from "./karst_shepherd";
import { swedish_vallhund } from "./swedish_vallhund";
import { bearded_collie } from "./bearded_collie";
import { beagle } from "./beagle";
import { irish_terrier } from "./irish_terrier";
import { mioritic } from "./mioritic";
import { mexican_hairless_dog } from "./mexican_hairless_dog";
import { black_and_tan_coonhound } from "./black_and_tan_coonhound";
import { dandie_dinmont_terrier } from "./dandie_dinmont_terrier";
import { griffon_belge } from "./griffon_belge";
import { shetland_sheepdog } from "./shetland_sheepdog";
import { pyrenean_sheepdog_smooth_faced } from "./pyrenean_sheepdog_smooth_faced";
import { entlebucher_mountain_dog } from "./entlebucher_mountain_dog";
import { magyar_agar } from "./magyar_agar";
import { istrian_shorthaired_hound } from "./istrian_shorthaired_hound";
import { australian_stumpy_tail_cattle_dog } from "./australian_stumpy_tail_cattle_dog";
import { english_foxhound } from "./english_foxhound";
import { sealyham_terrier } from "./sealyham_terrier";
import { majorca_shepherd_dog } from "./majorca_shepherd_dog";
import { king_charles_spaniel } from "./king_charles_spaniel";


export const breedData: readonly Breed[] = [
  berger_blanc_suisse,
  braque_francais_gascogne,
  eurasier,
  glen_of_imaal_terrier,
  great_pyrenees,
  hokkaido_ken,
  italian_greyhound,
  pharaoh_hound,
  russian_toy,
  schweizer_laufhund,
  slovak_cuvac,
  staffordshire_bull_terrier,
  wirehaired_vizsla,
  kromfohrlander,
  coton_de_tulear,
  cirneco_dell_etna,
  nova_scotia_duck_tolling_retriever,
  bloodhound,
  grand_anglo_francais_tricolore,
  grand_anglo_francais_blanc_et_orange,
  tornjak,
  bullmastiff,
  bucovina_shepherd_dog,
  boykin_spaniel,
  artois_hound,
  old_danish_pointer,
  maremma_sheepdog,
  hovawart,
  american_english_coonhound,
  english_setter,
  pyrenean_mastiff,
  tibetan_terrier,
  blackmouth_cur,
  german_rough_haired_pointer,
  tyrolean_hound,
  bernese_mountain_dog,
  brittany,
  great_dane,
  gascon_saintongeois,
  alpine_dachsbracke,
  parson_russell_terrier,
  german_shepherd_dog,
  drentse_patrijshond,
  stabyhoun,
  lowchen,
  collie_rough,
  japanese_chin,
  petit_brabancon,
  dutch_smoushond,
  dalmatian,
  samoyed,
  jack_russell_terrier,
  american_cocker_spaniel,
  canadian_eskimo_dog,
  scottish_deerhound,
  skye_terrier,
  yorkshire_terrier,
  basset_griffon_vendeen_petit,
  gordon_setter,
  afghan_hound,
  chow_chow,
  airedale_terrier,
  doberman_pinscher,
  welsh_terrier,
  finnish_hound,
  aidi,
  puli,
  portuguese_water_dog,
  chinese_crested_dog,
  griffon_bleu_de_gascogne,
  braque_saint_germain,
  schipperke,
  braque_d_auvergne,
  english_toy_terrier_black_tan,
  clumber_spaniel,
  broholmer,
  manchester_terrier,
  spinone_italiano,
  mudi,
  rafeiro_do_alentejo,
  polish_hound,
  icelandic_sheepdog,
  old_english_sheepdog,
  saluki,
  grey_norwegian_elkhound,
  ariegeois,
  lancashire_heeler,
  german_spitz,
  shiba_inu,
  belgian_shepherd_dog_malinois,
  bulldog,
  schapendoes,
  toy_fox_terrier,
  sabueso_espanol,
  american_akita,
  golden_retriever,
  bull_terrier,
  austrian_pinscher,
  swedish_lapphund,
  lhasa_apso,
  papillon_and_phalene,
  chien_francais_tricolore,
  shar_pei,
  kai_ken,
  german_longhaired_pointer,
  ibizan_hound,
  black_norwegian_elkhound,
  australian_silky_terrier,
  american_bulldog,
  cairn_terrier,
  kooikerhondje,
  norfolk_terrier,
  central_asian_shepherd_dog,
  drever,
  perro_de_presa_mallorquin,
  epagneul_bleu_de_picardie,
  posavac_hound,
  beauceron,
  berger_picard,
  podenco_canario,
  sussex_spaniel,
  cesky_fousek,
  bull_terrier_miniature,
  akita_inu,
  schweizerischer_niederlaufhund,
  boxer,
  pug,
  segugio_italiano_a_pelo_forte,
  kuvasz,
  schillerstovare,
  american_staffordshire_terrier,
  beagle_harrier,
  treeing_walker_coonhound,
  segugio_italiano_a_pelo_raso,
  cao_de_castro_laboreiro,
  american_eskimo_dog,
  finnish_spitz,
  transylvanian_hound,
  hamiltonstovare,
  basset_hound,
  greenland_dog,
  estrela_mountain_dog,
  west_highland_white_terrier,
  patterdale_terrier,
  istrian_coarse_haired_hound,
  appenzeller_sennenhund,
  azawakh,
  english_cocker_spaniel,
  danish_swedish_farmdog,
  griffon_bruxellois_80,
  barbet,
  scottish_terrier,
  briard,
  weimaraner,
  curly_coated_retriever,
  spanish_mastiff,
  norrbottenspets,
  rhodesian_ridgeback,
  whippet,
  fox_terrier_smooth,
  bolognese,
  belgian_shepherd_dog_groenendael,
  basset_bleu_de_gascogne,
  croatian_sheepdog,
  harrier,
  peruvian_hairless_dog,
  montenegrin_mountain_hound,
  halden_hound,
  caucasian_shepherd_dog,
  english_springer_spaniel,
  alaskan_malamute,
  landseer,
  welsh_corgi_cardigan,
  carpathian_shepherd_dog,
  kerry_blue_terrier,
  basset_griffon_vendeen_grand,
  irish_water_spaniel,
  belgian_shepherd_dog_laekenois,
  bouvier_des_flandres,
  basset_fauve_de_bretagne,
  australian_cattle_dog,
  grand_anglo_francais_blanc_et_noir,
  picardy_spaniel,
  dogo_argentino,
  greater_swiss_mountain_dog,
  greyhound,
  cane_corso,
  lagotto_romagnolo,
  slovakian_rough_haired_pointer,
  thai_bangkaew_dog,
  shih_tzu,
  perro_de_presa_canario,
  belgian_shepherd_dog_tervuren,
  pekingese,
  affenpinscher,
  dachshund,
  standard_schnauzer,
  boston_terrier,
  saarlooswolfhond,
  welsh_springer_spaniel,
  french_spaniel,
  lakeland_terrier,
  portuguese_pointer,
  uruguayan_cimarron,
  west_siberian_laika,
  japanese_spitz,
  cao_da_serra_de_aires,
  shikoku_ken,
  american_hairless_terrier,
  fox_terrier_wire,
  polish_lowland_sheepdog,
  south_russian_ovcharka,
  border_collie,
  pont_audemer_spaniel,
  jamthund,
  bedlington_terrier,
  thai_ridgeback,
  german_shorthaired_pointer,
  galgo_espanol,
  chien_francais_blanc_et_noir,
  poitevin,
  miniature_schnauzer,
  pyrenean_sheepdog_longhaired,
  polish_hunting_dog,
  volpino_italiano,
  wetterhoun,
  labradoodle,
  komondor,
  cao_fila_de_sao_miguel,
  anatolian_shepherd_dog,
  soft_coated_wheaten_terrier,
  plott_hound,
  bavarian_mountain_hound,
  sarplaninac,
  catalan_sheepdog,
  serbian_hound,
  styrian_coarse_haired_hound,
  keeshond,
  east_siberian_laika,
  basset_artesien_normand,
  irish_wolfhound,
  burgos_pointer,
  billy,
  newfoundland,
  australian_terrier,
  austrian_black_and_tan_hound,
  cavalier_king_charles_spaniel,
  taiwan_dog,
  smalandsstovare,
  griffon_fauve_de_bretagne,
  st_bernard,
  griffon_nivernais,
  carolina_dog,
  kishu_ken,
  leonberger,
  braque_francais_pyrenees,
  poodle,
  karelian_bear_dog,
  lapponian_herder,
  australian_kelpie,
  borzoi,
  japanese_terrier,
  fila_brasileiro,
  field_spaniel,
  pumi,
  rat_terrier,
  pudelpointer,
  miniature_pinscher,
  ariege_pointer,
  munsterlander_small,
  american_foxhound,
  chesapeake_bay_retriever,
  dutch_shepherd_dog,
  norwegian_lundehund,
  chien_francais_blanc_et_orange,
  polish_tatra_sheepdog,
  german_wirehaired_pointer,
  labrador_retriever,
  rottweiler,
  porcelaine,
  pomeranian,
  bosnian_coarse_haired_hound,
  american_pit_bull_terrier,
  hanover_hound,
  irish_setter,
  brazilian_terrier,
  hygenhund,
  australian_shepherd,
  czechoslovak_wolfdog,
  cesky_terrier,
  otterhound,
  russo_european_laika,
  border_terrier,
  redbone_coonhound,
  anglo_francais_de_petite_venerie,
  korean_jindo,
  welsh_corgi_pembroke,
  bluetick_coonhound,
  havanese,
  bergamasco_shepherd,
  american_water_spaniel,
  jagdterrier,
  vizsla,
  tibetan_mastiff,
  slovensky_kopov,
  english_mastiff,
  bleu_de_gascogne_petit,
  dunker,
  portuguese_podengo,
  collie_smooth,
  deutsche_bracke,
  catahoula_cur,
  dogue_de_bordeaux,
  german_spaniel,
  tosa,
  giant_schnauzer,
  german_pinscher,
  norwich_terrier,
  westphalian_dachsbracke,
  greek_harehound,
  maltese,
  bleu_de_gascogne_grand,
  goldendoodle,
  alaskan_klee_kai,
  olde_english_bulldogge,
  basenji,
  briquet_griffon_vendeen,
  bracco_italiano,
  polish_greyhound,
  canaan_dog,
  wirehaired_pointing_griffon,
  tibetan_spaniel,
  spanish_water_dog,
  serbian_tricolour_hound,
  bouvier_des_ardennes,
  boerboel,
  flat_coated_retriever,
  norwegian_buhund,
  braque_du_bourbonnais,
  munsterlander_large,
  irish_red_and_white_setter,
  siberian_husky,
  chihuahua,
  neapolitan_mastiff,
  french_bulldog,
  grand_griffon_vendeen,
  bichon_frise,
  black_russian_terrier,
  finnish_lapphund,
  sloughi,
  pointer,
  karst_shepherd,
  swedish_vallhund,
  bearded_collie,
  beagle,
  irish_terrier,
  mioritic,
  mexican_hairless_dog,
  black_and_tan_coonhound,
  dandie_dinmont_terrier,
  griffon_belge,
  shetland_sheepdog,
  pyrenean_sheepdog_smooth_faced,
  entlebucher_mountain_dog,
  magyar_agar,
  istrian_shorthaired_hound,
  australian_stumpy_tail_cattle_dog,
  english_foxhound,
  sealyham_terrier,
  majorca_shepherd_dog,
  king_charles_spaniel,
];
