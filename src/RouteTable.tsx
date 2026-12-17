import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
const IndustrialAnimation = lazy(() => import("./components/IndustrialAnimation"));
// Lazy-load all page components for code splitting
// Dynamic Route Components for Programmatic SEO Scale
const AdvancedMethodLocationPage = lazy(() => import("./components/AdvancedMethodLocationPage"));
const IndustryLocationPage = lazy(() => import("./components/IndustryLocationPage"));
const InspectionServiceLocationPage = lazy(() => import("./components/InspectionServiceLocationPage"));
const CertTrainingLocationPage = lazy(() => import("./components/CertTrainingLocationPage"));
const DynamicCityRoute = lazy(() => import("./components/DynamicCityRoute"));
const ThreeDScanning = lazy(() => import("./pages/ThreeDScanning"));
const DynamicCorporateTrainingRoute = lazy(() => import("./components/DynamicCorporateTrainingRoute"));
const CorporateNDTTraining = lazy(() => import("./pages/CorporateNDTTraining"));

// === CORPORATE TRAINING VERTICALS 2026-05-09 ===
const CorporateTrainingOilGas = lazy(() => import("./pages/corporate-training/OilGas"));
const CorporateTrainingAerospace = lazy(() => import("./pages/corporate-training/Aerospace"));
const CorporateTrainingNuclear = lazy(() => import("./pages/corporate-training/Nuclear"));
const CorporateTrainingMarine = lazy(() => import("./pages/corporate-training/Marine"));
const CorporateTrainingRenewableEnergy = lazy(() => import("./pages/corporate-training/RenewableEnergy"));
const CorporateTrainingPetrochemical = lazy(() => import("./pages/corporate-training/Petrochemical"));
const CorporateTrainingPowerGeneration = lazy(() => import("./pages/corporate-training/PowerGeneration"));
const CorporateTrainingFabrication = lazy(() => import("./pages/corporate-training/Fabrication"));
const CorporateTrainingMaritime = lazy(() => import("./pages/corporate-training/Maritime"));
const CorporateTrainingDefense = lazy(() => import("./pages/corporate-training/Defense"));

// === ERP/DT PRODUCT HUB 2026-05-09 ===
const CompareAtlantisDtVsAvevaPiSystem = lazy(() => import("./pages/compare/AtlantisDtVsAvevaPiSystem"));
const CompareAtlantisDtVsOsisoftPi = lazy(() => import("./pages/compare/AtlantisDtVsOsisoftPi"));
const CompareAtlantisDtVsHexagonEam = lazy(() => import("./pages/compare/AtlantisDtVsHexagonEam"));
const CompareAtlantisDtVsSiemensMindsphere = lazy(() => import("./pages/compare/AtlantisDtVsSiemensMindsphere"));
const CompareAtlantisDtVsGePredix = lazy(() => import("./pages/compare/AtlantisDtVsGePredix"));
const CompareAtlantisDtVsIbmMaximo = lazy(() => import("./pages/compare/AtlantisDtVsIbmMaximo"));
const CompareAtlantisDtVsBentleyItwin = lazy(() => import("./pages/compare/AtlantisDtVsBentleyItwin"));
const CompareAtlantisDtVsAspenMtell = lazy(() => import("./pages/compare/AtlantisDtVsAspenMtell"));
// === DT day-1 expansion 2026-05-24 — comparison pages ===
const CompareAtlantisDtVsCogniteDataFusion = lazy(() => import("./pages/compare/AtlantisDtVsCogniteDataFusion"));
const CompareAtlantisDtVsPtcThingworx = lazy(() => import("./pages/compare/AtlantisDtVsPtcThingworx"));
const CompareAtlantisDtVsMicrosoftAzureDigitalTwins = lazy(() => import("./pages/compare/AtlantisDtVsMicrosoftAzureDigitalTwins"));
// === END DT day-1 expansion 2026-05-24 — comparison pages ===
const IntegrationSapPm = lazy(() => import("./pages/integrations/SapPm"));
const IntegrationIbmMaximo = lazy(() => import("./pages/integrations/IbmMaximo"));
const IntegrationMeridiumApm = lazy(() => import("./pages/integrations/MeridiumApm"));
const IntegrationAspenMtell = lazy(() => import("./pages/integrations/AspenMtell"));
const IntegrationGeVernovaApm = lazy(() => import("./pages/integrations/GeVernovaApm"));
const IntegrationOracleErpCloud = lazy(() => import("./pages/integrations/OracleErpCloud"));
// === software-assets 2026-09-29: report templates + integration guides ===
const SaIntegrationGuide = lazy(() => import("./pages/software-assets/IntegrationGuide"));
const SaReportTemplatesHub = lazy(() => import("./pages/software-assets/ReportTemplatesHub"));
const SaReportTemplatePage = lazy(() => import("./pages/software-assets/ReportTemplatePage"));
const DtUseCaseRefinery = lazy(() => import("./pages/digital-twins-usecases/Refinery"));
const DtUseCaseFpso = lazy(() => import("./pages/digital-twins-usecases/Fpso"));
const DtUseCaseStorageTank = lazy(() => import("./pages/digital-twins-usecases/StorageTank"));
const DtUseCasePipeline = lazy(() => import("./pages/digital-twins-usecases/Pipeline"));
const DtUseCaseNuclearPlant = lazy(() => import("./pages/digital-twins-usecases/NuclearPlant"));
const DtUseCaseWindFarm = lazy(() => import("./pages/digital-twins-usecases/WindFarm"));
const DtUseCaseOffshorePlatform = lazy(() => import("./pages/digital-twins-usecases/OffshorePlatform"));
const DtUseCasePetrochemicalComplex = lazy(() => import("./pages/digital-twins-usecases/PetrochemicalComplex"));
const DtUseCaseHeatExchanger = lazy(() => import("./pages/digital-twins-usecases/HeatExchanger"));
const DtUseCasePressureVessel = lazy(() => import("./pages/digital-twins-usecases/PressureVessel"));
const DtUseCaseSubsea = lazy(() => import("./pages/digital-twins-usecases/Subsea"));
const DtUseCaseDataCenter = lazy(() => import("./pages/digital-twins-usecases/DataCenter"));
// === DT day-1 expansion 2026-05-24 — use-case pages ===
const DtUseCaseLngTerminal = lazy(() => import("./pages/digital-twins-usecases/LngTerminal"));
const DtUseCaseHydrogenElectrolyzer = lazy(() => import("./pages/digital-twins-usecases/HydrogenElectrolyzer"));
const DtUseCaseAmmoniaPlant = lazy(() => import("./pages/digital-twins-usecases/AmmoniaPlant"));
const DtUseCaseBatteryStorage = lazy(() => import("./pages/digital-twins-usecases/BatteryStorage"));
const DtUseCaseSolarFarm = lazy(() => import("./pages/digital-twins-usecases/SolarFarm"));
// === END DT day-1 expansion 2026-05-24 — use-case pages ===
// === DT day-2 expansion 2026-05-25 ===
// 12 use-case x city combo pages
const DtComboRefineryHouston = lazy(() => import("./pages/digital-twins-combos/RefineryHouston"));
const DtComboRefineryJamnagar = lazy(() => import("./pages/digital-twins-combos/RefineryJamnagar"));
const DtComboRefineryRotterdam = lazy(() => import("./pages/digital-twins-combos/RefineryRotterdam"));
const DtComboLngTerminalDoha = lazy(() => import("./pages/digital-twins-combos/LngTerminalDoha"));
const DtComboLngTerminalPengerang = lazy(() => import("./pages/digital-twins-combos/LngTerminalPengerang"));
const DtComboPipelineCalgary = lazy(() => import("./pages/digital-twins-combos/PipelineCalgary"));
const DtComboOffshorePlatformAberdeen = lazy(() => import("./pages/digital-twins-combos/OffshorePlatformAberdeen"));
const DtComboOffshorePlatformStavanger = lazy(() => import("./pages/digital-twins-combos/OffshorePlatformStavanger"));
const DtComboPetrochemicalJubail = lazy(() => import("./pages/digital-twins-combos/PetrochemicalJubail"));
const DtComboNuclearPlantToronto = lazy(() => import("./pages/digital-twins-combos/NuclearPlantToronto"));
const DtComboStorageTankCushing = lazy(() => import("./pages/digital-twins-combos/StorageTankCushing"));
const DtComboDataCenterSingapore = lazy(() => import("./pages/digital-twins-combos/DataCenterSingapore"));
// New DT city page (day-2): khobar (others already wired)
const DigitalTwinKhobar = lazy(() => import("./pages/digital-twin-khobar"));
// 4 DT tech-comparison pages
const CompareDigitalTwinVsBim = lazy(() => import("./pages/compare/DigitalTwinVsBim"));
const CompareDigitalTwinVs3dCad = lazy(() => import("./pages/compare/DigitalTwinVs3dCad"));
const CompareDigitalTwinVsIotDashboard = lazy(() => import("./pages/compare/DigitalTwinVsIotDashboard"));
const CompareDigitalTwinVsCmms = lazy(() => import("./pages/compare/DigitalTwinVsCmms"));
// === END DT day-2 expansion 2026-05-25 ===

const Index = lazy(() => import("./pages/Index"));
const About = lazy(() => import("./pages/About"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy")); // 2026-10-31 owner: URL only, never in navigation or footer
const Careers = lazy(() => import("./pages/Careers")); // 2026-11-20 owner: careers section
const CareerJob = lazy(() => import("./pages/CareerJob")); // 2026-11-20 owner: one page per open position
const Brochure = lazy(() => import("./pages/Brochure")); // 2026-11-07 owner: company brochure 2026, view + download
const Training = lazy(() => import("./pages/Training"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const DigitalTwins = lazy(() => import("./pages/DigitalTwins"));
const DigitalTwinsExperience = lazy(() => import("./pages/DigitalTwinsExperience"));
const Erp = lazy(() => import("./pages/Erp"));
const ErpAppsHub = lazy(() => import("./pages/ErpAppsHub"));
const BusinessConsulting = lazy(() => import("./pages/BusinessConsulting"));
const ErpPricing = lazy(() => import("./pages/ErpPricing")); // USA & Canada ERP plans (owner, 2026-10-07)
const ErpSolutionsHub = lazy(() => import("./pages/ErpSolutionsHub")); // 2026-11-06 problem -> solution guides
const ErpSolutionPage = lazy(() => import("./pages/ErpSolutionPage"));
const ErpAppPage = lazy(() => import("./pages/ErpAppPage"));
const PracticalNdt = lazy(() => import("./pages/PracticalNdt"));
const InspectionServices = lazy(() => import("./pages/InspectionServices"));
// Geo hubs 2026-10-02: one component for every hub; paths from the generated index (scripts/build-geo-hubs.mjs).
const GeoHubRoute = lazy(() => import("./components/GeoHubRoute"));
import geoHubIndex from "./data/geo-hubs.json";
const PracticalNdtHouston = lazy(() => import("./pages/practical-ndt-houston"));
const PracticalNdtDallas = lazy(() => import("./pages/practical-ndt-dallas"));
const PracticalNdtCalgary = lazy(() => import("./pages/practical-ndt-calgary"));
const PracticalNdtEdmonton = lazy(() => import("./pages/practical-ndt-edmonton"));
const PracticalNdtDenver = lazy(() => import("./pages/practical-ndt-denver"));
const PracticalNdtPittsburgh = lazy(() => import("./pages/practical-ndt-pittsburgh"));
const PracticalNdtNewOrleans = lazy(() => import("./pages/practical-ndt-new-orleans"));
const PracticalNdtBatonRouge = lazy(() => import("./pages/practical-ndt-baton-rouge"));
const PracticalNdtBeaumont = lazy(() => import("./pages/practical-ndt-beaumont"));
const PracticalNdtCorpusChristi = lazy(() => import("./pages/practical-ndt-corpus-christi"));
const PracticalNdtTulsa = lazy(() => import("./pages/practical-ndt-tulsa"));
const PracticalNdtMidland = lazy(() => import("./pages/practical-ndt-midland"));
const PracticalNdtToronto = lazy(() => import("./pages/practical-ndt-toronto"));
const PracticalNdtLosAngeles = lazy(() => import("./pages/practical-ndt-los-angeles"));
const PracticalNdtAberdeen = lazy(() => import("./pages/practical-ndt-aberdeen"));
const PracticalNdtRotterdam = lazy(() => import("./pages/practical-ndt-rotterdam"));
const PracticalNdtStavanger = lazy(() => import("./pages/practical-ndt-stavanger"));
const PracticalNdtTeesside = lazy(() => import("./pages/practical-ndt-teesside"));
const PracticalNdtPerth = lazy(() => import("./pages/practical-ndt-perth"));
const PracticalNdtBrisbane = lazy(() => import("./pages/practical-ndt-brisbane"));
const PracticalNdtMelbourne = lazy(() => import("./pages/practical-ndt-melbourne"));
const PracticalNdtTokyo = lazy(() => import("./pages/practical-ndt-tokyo"));
const PracticalNdtSingapore = lazy(() => import("./pages/practical-ndt-singapore"));
const PracticalNdtHamburg = lazy(() => import("./pages/practical-ndt-hamburg"));
const PracticalNdtAntwerp = lazy(() => import("./pages/practical-ndt-antwerp"));
const PracticalNdtMumbai = lazy(() => import("./pages/practical-ndt-mumbai"));
const PracticalNdtChennai = lazy(() => import("./pages/practical-ndt-chennai"));
const PracticalNdtHyderabad = lazy(() => import("./pages/practical-ndt-hyderabad"));
const PracticalNdtDubai = lazy(() => import("./pages/practical-ndt-dubai"));
const PracticalNdtAbuDhabi = lazy(() => import("./pages/practical-ndt-abu-dhabi"));
const PracticalNdtKualaLumpur = lazy(() => import("./pages/practical-ndt-kuala-lumpur"));
const PracticalNdtHoChiMinhCity = lazy(() => import("./pages/practical-ndt-ho-chi-minh-city"));
const PracticalNdtAuckland = lazy(() => import("./pages/practical-ndt-auckland"));
const PracticalNdtYokohama = lazy(() => import("./pages/practical-ndt-yokohama"));
const PracticalNdtRiyadh = lazy(() => import("./pages/practical-ndt-riyadh"));
const PracticalNdtDammam = lazy(() => import("./pages/practical-ndt-dammam"));
const PracticalNdtDoha = lazy(() => import("./pages/practical-ndt-doha"));
const PracticalNdtLagos = lazy(() => import("./pages/practical-ndt-lagos"));
const PracticalNdtJohannesburg = lazy(() => import("./pages/practical-ndt-johannesburg"));
const PracticalNdtJakarta = lazy(() => import("./pages/practical-ndt-jakarta"));
const PracticalNdtManila = lazy(() => import("./pages/practical-ndt-manila"));
const PracticalNdtPortArthur = lazy(() => import("./pages/practical-ndt-port-arthur"));
const PracticalNdtTexasCity = lazy(() => import("./pages/practical-ndt-texas-city"));
const PracticalNdtFreeport = lazy(() => import("./pages/practical-ndt-freeport"));
const PracticalNdtGalveston = lazy(() => import("./pages/practical-ndt-galveston"));
const PracticalNdtSanAntonio = lazy(() => import("./pages/practical-ndt-san-antonio"));
const PracticalNdtVictoriaTx = lazy(() => import("./pages/practical-ndt-victoria-tx"));
const PracticalNdtAbilene = lazy(() => import("./pages/practical-ndt-abilene"));
const PracticalNdtAmarillo = lazy(() => import("./pages/practical-ndt-amarillo"));
const PracticalNdtLongview = lazy(() => import("./pages/practical-ndt-longview"));
const PracticalNdtLakeCharles = lazy(() => import("./pages/practical-ndt-lake-charles"));
const PracticalNdtLafayetteLa = lazy(() => import("./pages/practical-ndt-lafayette-la"));
const PracticalNdtShreveport = lazy(() => import("./pages/practical-ndt-shreveport"));
const PracticalNdtHouma = lazy(() => import("./pages/practical-ndt-houma"));
const PracticalNdtOklahomaCity = lazy(() => import("./pages/practical-ndt-oklahoma-city"));
const PracticalNdtPoncaCity = lazy(() => import("./pages/practical-ndt-ponca-city"));
const PracticalNdtGreeley = lazy(() => import("./pages/practical-ndt-greeley"));
const PracticalNdtCasper = lazy(() => import("./pages/practical-ndt-casper"));
const PracticalNdtCheyenne = lazy(() => import("./pages/practical-ndt-cheyenne"));
const PracticalNdtBillings = lazy(() => import("./pages/practical-ndt-billings"));
const PracticalNdtBismarck = lazy(() => import("./pages/practical-ndt-bismarck"));
const PracticalNdtWilliston = lazy(() => import("./pages/practical-ndt-williston"));
const PracticalNdtSaltLakeCity = lazy(() => import("./pages/practical-ndt-salt-lake-city"));
const PracticalNdtReno = lazy(() => import("./pages/practical-ndt-reno"));
const PracticalNdtLasVegas = lazy(() => import("./pages/practical-ndt-las-vegas"));
const PracticalNdtPhoenix = lazy(() => import("./pages/practical-ndt-phoenix"));
const PracticalNdtTucson = lazy(() => import("./pages/practical-ndt-tucson"));
const PracticalNdtAlbuquerque = lazy(() => import("./pages/practical-ndt-albuquerque"));
const PracticalNdtBakersfield = lazy(() => import("./pages/practical-ndt-bakersfield"));
const PracticalNdtLongBeach = lazy(() => import("./pages/practical-ndt-long-beach"));
const PracticalNdtSanFranciscoBay = lazy(() => import("./pages/practical-ndt-san-francisco-bay"));
const PracticalNdtSanDiego = lazy(() => import("./pages/practical-ndt-san-diego"));
const PracticalNdtSacramento = lazy(() => import("./pages/practical-ndt-sacramento"));
const PracticalNdtFresno = lazy(() => import("./pages/practical-ndt-fresno"));
const PracticalNdtSeattle = lazy(() => import("./pages/practical-ndt-seattle"));
const PracticalNdtTacoma = lazy(() => import("./pages/practical-ndt-tacoma"));
const PracticalNdtPortland = lazy(() => import("./pages/practical-ndt-portland"));
const PracticalNdtAnchorage = lazy(() => import("./pages/practical-ndt-anchorage"));
const PracticalNdtChicago = lazy(() => import("./pages/practical-ndt-chicago"));
const PracticalNdtPeoria = lazy(() => import("./pages/practical-ndt-peoria"));
const PracticalNdtDetroit = lazy(() => import("./pages/practical-ndt-detroit"));
const PracticalNdtFlint = lazy(() => import("./pages/practical-ndt-flint"));
const PracticalNdtCleveland = lazy(() => import("./pages/practical-ndt-cleveland"));
const PracticalNdtToledo = lazy(() => import("./pages/practical-ndt-toledo"));
const PracticalNdtCincinnati = lazy(() => import("./pages/practical-ndt-cincinnati"));
const PracticalNdtAkron = lazy(() => import("./pages/practical-ndt-akron"));
const PracticalNdtYoungstown = lazy(() => import("./pages/practical-ndt-youngstown"));
const PracticalNdtIndianapolis = lazy(() => import("./pages/practical-ndt-indianapolis"));
const PracticalNdtGary = lazy(() => import("./pages/practical-ndt-gary"));
const PracticalNdtMilwaukee = lazy(() => import("./pages/practical-ndt-milwaukee"));
const PracticalNdtGreenBay = lazy(() => import("./pages/practical-ndt-green-bay"));
const PracticalNdtMinneapolis = lazy(() => import("./pages/practical-ndt-minneapolis"));
const PracticalNdtDuluth = lazy(() => import("./pages/practical-ndt-duluth"));
const PracticalNdtStLouis = lazy(() => import("./pages/practical-ndt-st-louis"));
const PracticalNdtKansasCity = lazy(() => import("./pages/practical-ndt-kansas-city"));
const PracticalNdtWichita = lazy(() => import("./pages/practical-ndt-wichita"));
const PracticalNdtOmaha = lazy(() => import("./pages/practical-ndt-omaha"));
const PracticalNdtDesMoines = lazy(() => import("./pages/practical-ndt-des-moines"));
const PracticalNdtNewYork = lazy(() => import("./pages/practical-ndt-new-york"));
const PracticalNdtBuffalo = lazy(() => import("./pages/practical-ndt-buffalo"));
const PracticalNdtRochesterNy = lazy(() => import("./pages/practical-ndt-rochester-ny"));
const PracticalNdtAlbany = lazy(() => import("./pages/practical-ndt-albany"));
const PracticalNdtPhiladelphia = lazy(() => import("./pages/practical-ndt-philadelphia"));
const PracticalNdtErie = lazy(() => import("./pages/practical-ndt-erie"));
const PracticalNdtHarrisburg = lazy(() => import("./pages/practical-ndt-harrisburg"));
const PracticalNdtBaltimore = lazy(() => import("./pages/practical-ndt-baltimore"));
const PracticalNdtNewark = lazy(() => import("./pages/practical-ndt-newark"));
const PracticalNdtBoston = lazy(() => import("./pages/practical-ndt-boston"));
const PracticalNdtProvidence = lazy(() => import("./pages/practical-ndt-providence"));
const PracticalNdtHartford = lazy(() => import("./pages/practical-ndt-hartford"));
const PracticalNdtPortlandMe = lazy(() => import("./pages/practical-ndt-portland-me"));
const PracticalNdtMorgantown = lazy(() => import("./pages/practical-ndt-morgantown"));
const PracticalNdtCharlestonWv = lazy(() => import("./pages/practical-ndt-charleston-wv"));
const PracticalNdtAtlanta = lazy(() => import("./pages/practical-ndt-atlanta"));
const PracticalNdtSavannah = lazy(() => import("./pages/practical-ndt-savannah"));
const PracticalNdtAugusta = lazy(() => import("./pages/practical-ndt-augusta"));
const PracticalNdtCharlotte = lazy(() => import("./pages/practical-ndt-charlotte"));
const PracticalNdtWilmingtonNc = lazy(() => import("./pages/practical-ndt-wilmington-nc"));
const PracticalNdtRaleigh = lazy(() => import("./pages/practical-ndt-raleigh"));
const PracticalNdtCharlestonSc = lazy(() => import("./pages/practical-ndt-charleston-sc"));
const PracticalNdtColumbiaSc = lazy(() => import("./pages/practical-ndt-columbia-sc"));
const PracticalNdtNorfolk = lazy(() => import("./pages/practical-ndt-norfolk"));
const PracticalNdtRichmond = lazy(() => import("./pages/practical-ndt-richmond"));
const PracticalNdtNewportNews = lazy(() => import("./pages/practical-ndt-newport-news"));
const PracticalNdtJacksonville = lazy(() => import("./pages/practical-ndt-jacksonville"));
const PracticalNdtTampa = lazy(() => import("./pages/practical-ndt-tampa"));
const PracticalNdtOrlando = lazy(() => import("./pages/practical-ndt-orlando"));
const PracticalNdtMiami = lazy(() => import("./pages/practical-ndt-miami"));
const PracticalNdtPensacola = lazy(() => import("./pages/practical-ndt-pensacola"));
const PracticalNdtMobile = lazy(() => import("./pages/practical-ndt-mobile"));
const PracticalNdtBirmingham = lazy(() => import("./pages/practical-ndt-birmingham"));
const PracticalNdtHuntsville = lazy(() => import("./pages/practical-ndt-huntsville"));
const PracticalNdtNashville = lazy(() => import("./pages/practical-ndt-nashville"));
const PracticalNdtMemphis = lazy(() => import("./pages/practical-ndt-memphis"));
const PracticalNdtKnoxville = lazy(() => import("./pages/practical-ndt-knoxville"));
const PracticalNdtChattanooga = lazy(() => import("./pages/practical-ndt-chattanooga"));
const PracticalNdtJacksonMs = lazy(() => import("./pages/practical-ndt-jackson-ms"));
const PracticalNdtPascagoula = lazy(() => import("./pages/practical-ndt-pascagoula"));
const PracticalNdtLittleRock = lazy(() => import("./pages/practical-ndt-little-rock"));
const PracticalNdtLouisville = lazy(() => import("./pages/practical-ndt-louisville"));
const PracticalNdtLexington = lazy(() => import("./pages/practical-ndt-lexington"));
const PracticalNdtAnchorageRefining = lazy(() => import("./pages/practical-ndt-anchorage-refining"));
const PracticalNdtHonolulu = lazy(() => import("./pages/practical-ndt-honolulu"));
const PracticalNdtVancouver = lazy(() => import("./pages/practical-ndt-vancouver"));
const PracticalNdtKamloops = lazy(() => import("./pages/practical-ndt-kamloops"));
const PracticalNdtPrinceGeorge = lazy(() => import("./pages/practical-ndt-prince-george"));
const PracticalNdtWinnipeg = lazy(() => import("./pages/practical-ndt-winnipeg"));
const PracticalNdtRegina = lazy(() => import("./pages/practical-ndt-regina"));
const PracticalNdtSaskatoon = lazy(() => import("./pages/practical-ndt-saskatoon"));
const PracticalNdtFortMcmurray = lazy(() => import("./pages/practical-ndt-fort-mcmurray"));
const PracticalNdtRedDeer = lazy(() => import("./pages/practical-ndt-red-deer"));
const PracticalNdtLethbridge = lazy(() => import("./pages/practical-ndt-lethbridge"));
const PracticalNdtSarnia = lazy(() => import("./pages/practical-ndt-sarnia"));
const PracticalNdtHamiltonOn = lazy(() => import("./pages/practical-ndt-hamilton-on"));
const PracticalNdtWindsorOn = lazy(() => import("./pages/practical-ndt-windsor-on"));
const PracticalNdtSudbury = lazy(() => import("./pages/practical-ndt-sudbury"));
const PracticalNdtOttawa = lazy(() => import("./pages/practical-ndt-ottawa"));
const PracticalNdtKitchener = lazy(() => import("./pages/practical-ndt-kitchener"));
const PracticalNdtMontreal = lazy(() => import("./pages/practical-ndt-montreal"));
const PracticalNdtQuebecCity = lazy(() => import("./pages/practical-ndt-quebec-city"));
const PracticalNdtSaguenay = lazy(() => import("./pages/practical-ndt-saguenay"));
const PracticalNdtHalifax = lazy(() => import("./pages/practical-ndt-halifax"));
const PracticalNdtSaintJohn = lazy(() => import("./pages/practical-ndt-saint-john"));
const PracticalNdtStJohnsNl = lazy(() => import("./pages/practical-ndt-st-johns-nl"));
const PracticalNdtMonterrey = lazy(() => import("./pages/practical-ndt-monterrey"));
const PracticalNdtTampico = lazy(() => import("./pages/practical-ndt-tampico"));
const PracticalNdtReynosa = lazy(() => import("./pages/practical-ndt-reynosa"));
const PracticalNdtVeracruz = lazy(() => import("./pages/practical-ndt-veracruz"));
const PracticalNdtCiudadDelCarmen = lazy(() => import("./pages/practical-ndt-ciudad-del-carmen"));
const PracticalNdtCoatzacoalcos = lazy(() => import("./pages/practical-ndt-coatzacoalcos"));
const PracticalNdtSaltillo = lazy(() => import("./pages/practical-ndt-saltillo"));
const PracticalNdtChihuahua = lazy(() => import("./pages/practical-ndt-chihuahua"));
const PracticalNdtTijuana = lazy(() => import("./pages/practical-ndt-tijuana"));
const PracticalNdtQueretaro = lazy(() => import("./pages/practical-ndt-queretaro"));
const PracticalNdtLaredo = lazy(() => import("./pages/practical-ndt-laredo"));
const PracticalNdtBrownsville = lazy(() => import("./pages/practical-ndt-brownsville"));
const PracticalNdtElPaso = lazy(() => import("./pages/practical-ndt-el-paso"));
const PracticalNdtWaco = lazy(() => import("./pages/practical-ndt-waco"));
const PracticalNdtCollegeStation = lazy(() => import("./pages/practical-ndt-college-station"));
const PracticalNdtConroe = lazy(() => import("./pages/practical-ndt-conroe"));
const PracticalNdtPasadenaTx = lazy(() => import("./pages/practical-ndt-pasadena-tx"));
const PracticalNdtDeerPark = lazy(() => import("./pages/practical-ndt-deer-park"));
const PracticalNdtBaytown = lazy(() => import("./pages/practical-ndt-baytown"));
const PracticalNdtSugarLand = lazy(() => import("./pages/practical-ndt-sugar-land"));
const PracticalNdtColoradoSprings = lazy(() => import("./pages/practical-ndt-colorado-springs"));
const PracticalNdtPueblo = lazy(() => import("./pages/practical-ndt-pueblo"));
const PracticalNdtGrandJunction = lazy(() => import("./pages/practical-ndt-grand-junction"));
const PracticalNdtIdahoFalls = lazy(() => import("./pages/practical-ndt-idaho-falls"));
const PracticalNdtBoise = lazy(() => import("./pages/practical-ndt-boise"));
const PracticalNdtSpokane = lazy(() => import("./pages/practical-ndt-spokane"));
const PracticalNdtRichland = lazy(() => import("./pages/practical-ndt-richland"));
const PracticalNdtEugene = lazy(() => import("./pages/practical-ndt-eugene"));
const PracticalNdtStockton = lazy(() => import("./pages/practical-ndt-stockton"));
const PracticalNdtSantaBarbara = lazy(() => import("./pages/practical-ndt-santa-barbara"));
const PracticalNdtPalmSprings = lazy(() => import("./pages/practical-ndt-palm-springs"));
const PracticalNdtRochesterMn = lazy(() => import("./pages/practical-ndt-rochester-mn"));
const PracticalNdtDavenport = lazy(() => import("./pages/practical-ndt-davenport"));
const PracticalNdtTopeka = lazy(() => import("./pages/practical-ndt-topeka"));
const PracticalNdtCatoosa = lazy(() => import("./pages/practical-ndt-catoosa"));
const PracticalNdtLawton = lazy(() => import("./pages/practical-ndt-lawton"));
const PracticalNdtFortWorth = lazy(() => import("./pages/practical-ndt-fort-worth"));
const PracticalNdtWichitaFalls = lazy(() => import("./pages/practical-ndt-wichita-falls"));
const PracticalNdtBeaumontPort = lazy(() => import("./pages/practical-ndt-beaumont-port"));
const PracticalNdtOrangeTx = lazy(() => import("./pages/practical-ndt-orange-tx"));
const PracticalNdtNewIberia = lazy(() => import("./pages/practical-ndt-new-iberia"));
const PracticalNdtMorganCity = lazy(() => import("./pages/practical-ndt-morgan-city"));
const PracticalNdtGulfport = lazy(() => import("./pages/practical-ndt-gulfport"));
const PracticalNdtBiloxi = lazy(() => import("./pages/practical-ndt-biloxi"));
const PracticalNdtGroton = lazy(() => import("./pages/practical-ndt-groton"));
const PracticalNdtBathMe = lazy(() => import("./pages/practical-ndt-bath-me"));
const PracticalNdtPittsfield = lazy(() => import("./pages/practical-ndt-pittsfield"));
const PracticalNdtWilmingtonDe = lazy(() => import("./pages/practical-ndt-wilmington-de"));
const PracticalNdtTrenton = lazy(() => import("./pages/practical-ndt-trenton"));
const PracticalNdtScranton = lazy(() => import("./pages/practical-ndt-scranton"));
const PracticalNdtJohnstown = lazy(() => import("./pages/practical-ndt-johnstown"));
const PracticalNdtColumbus = lazy(() => import("./pages/practical-ndt-columbus"));
const PracticalNdtDayton = lazy(() => import("./pages/practical-ndt-dayton"));
const PracticalNdtCanton = lazy(() => import("./pages/practical-ndt-canton"));
const PracticalNdtSouthBend = lazy(() => import("./pages/practical-ndt-south-bend"));
const PracticalNdtEvansville = lazy(() => import("./pages/practical-ndt-evansville"));
const PracticalNdtGrandRapids = lazy(() => import("./pages/practical-ndt-grand-rapids"));
const PracticalNdtSaginaw = lazy(() => import("./pages/practical-ndt-saginaw"));
const PracticalNdtRockford = lazy(() => import("./pages/practical-ndt-rockford"));
const PracticalNdtDecatur = lazy(() => import("./pages/practical-ndt-decatur"));
const PracticalNdtManitowoc = lazy(() => import("./pages/practical-ndt-manitowoc"));
const PracticalNdtLaCrosse = lazy(() => import("./pages/practical-ndt-la-crosse"));
const PracticalNdtSiouxFalls = lazy(() => import("./pages/practical-ndt-sioux-falls"));
const PracticalNdtFargo = lazy(() => import("./pages/practical-ndt-fargo"));
const PracticalNdtAnchorageNorthSlope = lazy(() => import("./pages/practical-ndt-anchorage-north-slope"));
const PracticalNdtVernal = lazy(() => import("./pages/practical-ndt-vernal"));
const PracticalNdtFarmingtonNm = lazy(() => import("./pages/practical-ndt-farmington-nm"));
const PracticalNdtHobbs = lazy(() => import("./pages/practical-ndt-hobbs"));
const PracticalNdtCarlsbadNm = lazy(() => import("./pages/practical-ndt-carlsbad-nm"));
const PracticalNdtHuntingtonWv = lazy(() => import("./pages/practical-ndt-huntington-wv"));
const PracticalNdtParkersburg = lazy(() => import("./pages/practical-ndt-parkersburg"));
const PracticalNdtLancasterPa = lazy(() => import("./pages/practical-ndt-lancaster-pa"));
const PracticalNdtAllentown = lazy(() => import("./pages/practical-ndt-allentown"));
const PracticalNdtTexas = lazy(() => import("./pages/practical-ndt-texas"));
const PracticalNdtAlberta = lazy(() => import("./pages/practical-ndt-alberta"));
const PracticalNdtColorado = lazy(() => import("./pages/practical-ndt-colorado"));
const PracticalNdtPennsylvania = lazy(() => import("./pages/practical-ndt-pennsylvania"));
const PracticalNdtLouisiana = lazy(() => import("./pages/practical-ndt-louisiana"));
const PracticalNdtOklahoma = lazy(() => import("./pages/practical-ndt-oklahoma"));
const PracticalNdtOntario = lazy(() => import("./pages/practical-ndt-ontario"));
const PracticalNdtCalifornia = lazy(() => import("./pages/practical-ndt-california"));
const PracticalNdtNorthDakota = lazy(() => import("./pages/practical-ndt-north-dakota"));
const PracticalNdtNewMexico = lazy(() => import("./pages/practical-ndt-new-mexico"));
const PracticalNdtWashington = lazy(() => import("./pages/practical-ndt-washington"));
const PracticalNdtAlaska = lazy(() => import("./pages/practical-ndt-alaska"));
const PracticalNdtIllinois = lazy(() => import("./pages/practical-ndt-illinois"));
const PracticalNdtMichigan = lazy(() => import("./pages/practical-ndt-michigan"));
const PracticalNdtOhio = lazy(() => import("./pages/practical-ndt-ohio"));
const PracticalNdtIndiana = lazy(() => import("./pages/practical-ndt-indiana"));
const PracticalNdtWisconsin = lazy(() => import("./pages/practical-ndt-wisconsin"));
const PracticalNdtMinnesota = lazy(() => import("./pages/practical-ndt-minnesota"));
const PracticalNdtNewYorkState = lazy(() => import("./pages/practical-ndt-new-york-state"));
const PracticalNdtWestVirginia = lazy(() => import("./pages/practical-ndt-west-virginia"));
const PracticalNdtGeorgia = lazy(() => import("./pages/practical-ndt-georgia"));
const PracticalNdtNorthCarolina = lazy(() => import("./pages/practical-ndt-north-carolina"));
const PracticalNdtVirginia = lazy(() => import("./pages/practical-ndt-virginia"));
const PracticalNdtFlorida = lazy(() => import("./pages/practical-ndt-florida"));
const PracticalNdtAlabama = lazy(() => import("./pages/practical-ndt-alabama"));
const PracticalNdtTennessee = lazy(() => import("./pages/practical-ndt-tennessee"));
const PracticalNdtMississippi = lazy(() => import("./pages/practical-ndt-mississippi"));
const PracticalNdtBritishColumbia = lazy(() => import("./pages/practical-ndt-british-columbia"));
const PracticalNdtQuebec = lazy(() => import("./pages/practical-ndt-quebec"));
const PracticalNdtArkansas = lazy(() => import("./pages/practical-ndt-arkansas"));
const PracticalNdtAustin = lazy(() => import("./pages/practical-ndt-austin"));
const PracticalNdtConnecticut = lazy(() => import("./pages/practical-ndt-connecticut"));
const PracticalNdtEastHartford = lazy(() => import("./pages/practical-ndt-east-hartford"));
const PracticalNdtIdaho = lazy(() => import("./pages/practical-ndt-idaho"));
const PracticalNdtKansas = lazy(() => import("./pages/practical-ndt-kansas"));
const PracticalNdtMartinez = lazy(() => import("./pages/practical-ndt-martinez"));
const PracticalNdtMaryland = lazy(() => import("./pages/practical-ndt-maryland"));
const PracticalNdtMissouri = lazy(() => import("./pages/practical-ndt-missouri"));
const PracticalNdtMontana = lazy(() => import("./pages/practical-ndt-montana"));
const PracticalNdtNewJersey = lazy(() => import("./pages/practical-ndt-new-jersey"));
const PracticalNdtOregon = lazy(() => import("./pages/practical-ndt-oregon"));
const PracticalNdtSanJose = lazy(() => import("./pages/practical-ndt-san-jose"));
const PracticalNdtSouthCarolina = lazy(() => import("./pages/practical-ndt-south-carolina"));
const PracticalNdtSpringfield = lazy(() => import("./pages/practical-ndt-springfield"));
const PracticalNdtWyoming = lazy(() => import("./pages/practical-ndt-wyoming"));
const PracticalNdtAhmadi = lazy(() => import("./pages/practical-ndt-ahmadi"));
const PracticalNdtAiken = lazy(() => import("./pages/practical-ndt-aiken"));
const PracticalNdtArizona = lazy(() => import("./pages/practical-ndt-arizona"));
const PracticalNdtBasra = lazy(() => import("./pages/practical-ndt-basra"));
const PracticalNdtDelaware = lazy(() => import("./pages/practical-ndt-delaware"));
const PracticalNdtDuqm = lazy(() => import("./pages/practical-ndt-duqm"));
const PracticalNdtFujairah = lazy(() => import("./pages/practical-ndt-fujairah"));
const PracticalNdtIowa = lazy(() => import("./pages/practical-ndt-iowa"));
const PracticalNdtJebelAli = lazy(() => import("./pages/practical-ndt-jebel-ali"));
const PracticalNdtJeddah = lazy(() => import("./pages/practical-ndt-jeddah"));
const PracticalNdtJubail = lazy(() => import("./pages/practical-ndt-jubail"));
const PracticalNdtKentucky = lazy(() => import("./pages/practical-ndt-kentucky"));
const PracticalNdtKhobar = lazy(() => import("./pages/practical-ndt-khobar"));
const PracticalNdtLynchburg = lazy(() => import("./pages/practical-ndt-lynchburg"));
const PracticalNdtMaine = lazy(() => import("./pages/practical-ndt-maine"));
const PracticalNdtManama = lazy(() => import("./pages/practical-ndt-manama"));
const PracticalNdtMassachusetts = lazy(() => import("./pages/practical-ndt-massachusetts"));
const PracticalNdtMesaieed = lazy(() => import("./pages/practical-ndt-mesaieed"));
const PracticalNdtMuscat = lazy(() => import("./pages/practical-ndt-muscat"));
const PracticalNdtNevada = lazy(() => import("./pages/practical-ndt-nevada"));
const PracticalNdtNewHampshire = lazy(() => import("./pages/practical-ndt-new-hampshire"));
const PracticalNdtNorthCharleston = lazy(() => import("./pages/practical-ndt-north-charleston"));
const PracticalNdtRabigh = lazy(() => import("./pages/practical-ndt-rabigh"));
const PracticalNdtRasAlKhaimah = lazy(() => import("./pages/practical-ndt-ras-al-khaimah"));
const PracticalNdtRasLaffan = lazy(() => import("./pages/practical-ndt-ras-laffan"));
const PracticalNdtRasTanura = lazy(() => import("./pages/practical-ndt-ras-tanura"));
const PracticalNdtRhodeIsland = lazy(() => import("./pages/practical-ndt-rhode-island"));
const PracticalNdtRuwais = lazy(() => import("./pages/practical-ndt-ruwais"));
const PracticalNdtSalalah = lazy(() => import("./pages/practical-ndt-salalah"));
const PracticalNdtSharjah = lazy(() => import("./pages/practical-ndt-sharjah"));
const PracticalNdtSohar = lazy(() => import("./pages/practical-ndt-sohar"));
const PracticalNdtSouthDakota = lazy(() => import("./pages/practical-ndt-south-dakota"));
const PracticalNdtUtah = lazy(() => import("./pages/practical-ndt-utah"));
const PracticalNdtWashingtonDc = lazy(() => import("./pages/practical-ndt-washington-dc"));
const PracticalNdtYanbu = lazy(() => import("./pages/practical-ndt-yanbu"));
const NDTConnect = lazy(() => import("./pages/NDTConnect"));
const BlogPage = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const Glossary = lazy(() => import("./pages/Glossary"));
const GlossaryTerm = lazy(() => import("./pages/GlossaryTerm"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const UltrasonicTesting = lazy(() => import("./pages/ultrasonic-testing"));
const MagneticParticleTesting = lazy(() => import("./pages/magnetic-particle-testing"));
const VisualTesting = lazy(() => import("./pages/visual-testing"));
const RadiographicTesting = lazy(() => import("./pages/radiographic-testing"));
const EddyCurrentTesting = lazy(() => import("./pages/eddy-current-testing"));
const PenetrantTesting = lazy(() => import("./pages/penetrant-testing"));
const PhasedArrayUT = lazy(() => import("@/pages/phased-array-ut"));
const TOFDTesting = lazy(() => import("@/pages/tofd-testing"));
const ConsultingServices = lazy(() => import("./pages/ConsultingServices"));
const ConsultingServicesUSA = lazy(() => import("./pages/ConsultingServices-USA"));
const ConsultingServicesMiddleEast = lazy(() => import("./pages/ConsultingServices-ME"));
const ConsultingServicesIndia = lazy(() => import("./pages/ConsultingServices-India"));
const TrainingUSA = lazy(() => import("./pages/Training-USA"));
const TrainingMiddleEast = lazy(() => import("./pages/Training-ME"));
const TrainingIndia = lazy(() => import("./pages/Training-India"));
const FAQPage = lazy(() => import("./pages/FAQ"));
const NDTMethodsPage = lazy(() => import("./pages/NDTMethods"));
const HyderabadTraining = lazy(() => import("./pages/HyderabadTraining"));
// Method + Training pillar hubs (clean-slug pillar pages for head-term SEO)
const NDTTrainingHub = lazy(() => import("./pages/NDTTrainingHub"));
const UltrasonicTestingHub = lazy(() => import("./pages/UltrasonicTestingHub"));
const MagneticParticleTestingHub = lazy(() => import("./pages/MagneticParticleTestingHub"));
const RadiographicTestingHub = lazy(() => import("./pages/RadiographicTestingHub"));
const EddyCurrentTestingHub = lazy(() => import("./pages/EddyCurrentTestingHub"));

// Loading component for lazy-loaded pages - prevents FOUC with solid background
const PageLoader = () => (
   <div data-page-loader="" className="fixed inset-0 z-50 bg-background flex items-center justify-center">
      <div className="text-center">
         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
         <p className="text-muted-foreground">Loading...</p>
      </div>
   </div>
);

// Helper to wrap lazy components with Suspense
const LazyRoute = ({ Component, componentProps }: { Component: React.LazyExoticComponent<React.ComponentType<any>>; componentProps?: Record<string, unknown> }) => (
   <Suspense fallback={<PageLoader />}>
      <Component {...(componentProps || {})} />
   </Suspense>
);

const DigitalTwinsNDT = lazy(() => import("./pages/digital-twins-ndt"));
const DigitalTwinsNDTGuide = lazy(() => import("./pages/digital-twins-ndt-guide"));
const DigitalTwinsOilGas = lazy(() => import("./pages/digital-twins-oil-gas"));
// Industry Landing Pages
const NDTForOilGas = lazy(() => import("./pages/ndt-for-oil-gas"));
const NDTForAerospace = lazy(() => import("./pages/ndt-for-aerospace"));
const NDTForPowerGeneration = lazy(() => import("./pages/ndt-for-power-generation"));
// Industry × Product (DT + ERP + Reporting) software pillars
const NDTSoftwareForPowerGeneration = lazy(() => import("./pages/ndt-software-for-power-generation"));
const BestNDTReportingSoftware2026 = lazy(() => import("./pages/best-ndt-reporting-software-2026"));
// Blog Posts
const API653TankInspectionGuide = lazy(() => import("./pages/api-653-tank-inspection-guide"));
const NDTCareerGuide = lazy(() => import("./pages/ndt-career-guide"));
const UTvsRTComparison = lazy(() => import("./pages/ut-vs-rt-comparison"));
// New Blog Posts - High-Volume SEO Targets
const EddyCurrentTestingGuide = lazy(() => import("./pages/blog/eddy-current-testing-complete-guide"));
const UltrasonicTestingGuide = lazy(() => import("./pages/blog/ultrasonic-testing-ultimate-guide"));
const API653CertificationGuide = lazy(() => import("./pages/blog/api-653-certification-complete-guide"));
const NDTSalaryGuide2026 = lazy(() => import("./pages/blog/ndt-salary-guide-2026-global"));
const RTvsUTComparison = lazy(() => import("./pages/blog/rt-vs-ut-complete-comparison"));
// 2026-05-17 GSC-driven additive batch — 12 new blog posts answering high-impression queries
const APIICPPassRates = lazy(() => import("./pages/blog/api-icp-pass-rates-510-vs-570-vs-653-2026"));
const ASNTLevel3Fees = lazy(() => import("./pages/blog/asnt-level-3-fees-2026-complete-pricing-table"));
const API5xxExamSchedule = lazy(() => import("./pages/blog/api-510-570-653-exam-schedule-2026"));
const API510BoK2026 = lazy(() => import("./pages/blog/api-510-body-of-knowledge-2026-changes-explained"));
const CWICostCalculator = lazy(() => import("./pages/blog/cwi-exam-cost-2026-total-investment-calculator"));
const CWIPassRateBreakdown = lazy(() => import("./pages/blog/cwi-pass-rate-by-part-a-b-c-breakdown"));
const MFLPipelineGuide = lazy(() => import("./pages/blog/mfl-pipeline-inspection-cost-vendors-when-to-use-vs-ut"));
const PAUTTechnicianSalary = lazy(() => import("./pages/blog/paut-technician-salary-2026-region-cert-industry"));
const API570InspectorSalary = lazy(() => import("./pages/blog/api-570-inspector-salary-2026-by-region-experience"));
const NDTInspectionCostMatrix = lazy(() => import("./pages/blog/ndt-inspection-cost-2026-by-method-pricing-matrix"));
const API653EditionExplained = lazy(() => import("./pages/blog/api-653-current-edition-2026-vs-bok-window-explained"));
const ISO9712VsASNTDecision = lazy(() => import("./pages/blog/iso-9712-vs-asnt-decision-flowchart-which-cert-by-country"));
// === Blog expansion 2026-05-23 ===
const BlogERPMalaysiaConstruction = lazy(() => import("./pages/blog/best-erp-software-malaysia-construction-oil-gas-2026"));
const BlogERPSingaporeConstruction = lazy(() => import("./pages/blog/best-erp-software-singapore-construction-2026"));
const BlogERPLondonAberdeenUK = lazy(() => import("./pages/blog/erp-software-london-affordable-uk-2026"));
const BlogWeldingFabricationERP = lazy(() => import("./pages/blog/welding-fabrication-erp-software-guide-2026"));
const BlogDTROICalculatorExamples = lazy(() => import("./pages/blog/digital-twin-platform-roi-calculator-examples-2026"));
const BlogDTAPIIntegrationGuide = lazy(() => import("./pages/blog/digital-twin-platform-api-access-integration-guide"));
const BlogAssetIntegrityDTGuide = lazy(() => import("./pages/blog/asset-integrity-digital-twin-guide-2026"));
const BlogAIPredictiveAviationNDT = lazy(() => import("./pages/blog/ai-predictive-maintenance-digital-twins-aviation-ndt"));
const BlogDTCorrosionVendorsComparison = lazy(() => import("./pages/blog/digital-twin-corrosion-monitoring-vendors-comparison"));
const BlogDTImplementationRoadmapOilGas = lazy(() => import("./pages/blog/digital-twin-implementation-roadmap-oil-gas-2026"));
const BlogAffordableERPAlternative = lazy(() => import("./pages/blog/affordable-erp-alternative-sap-oracle-netsuite-comparison"));
const BlogOdooVsSAPVsNetSuite = lazy(() => import("./pages/blog/atlantis-erp-vs-sap-vs-netsuite-comparison-2026"));
const BlogCRMForNDTInspectionGuide = lazy(() => import("./pages/blog/crm-for-ndt-inspection-companies-guide"));
const BlogEmailMarketingEngineeringServices = lazy(() => import("./pages/blog/email-marketing-for-engineering-services-companies"));
// === End blog expansion 2026-05-23 ===
// Certification Pages
const API510Certification = lazy(() => import("./pages/api-510-certification"));
const API570Certification = lazy(() => import("./pages/api-570-certification"));
const API653Certification = lazy(() => import("./pages/api-653-certification"));
const ASNTCertification = lazy(() => import("./pages/asnt-certification"));
const SntTc1aCertification = lazy(() => import("./pages/snt-tc-1a-certification"));
const AiNdtDefectDetection = lazy(() => import("./pages/ai-ndt-defect-detection"));
// === training method course pages 2026-08-07 ===
const AsntLevel2UtOnlineCourse = lazy(() => import("./pages/asnt-level-2-ut-online-course"));
const PautLevel2TrainingCourse = lazy(() => import("./pages/paut-level-2-training-course"));
const TofdTrainingCertificationCourse = lazy(() => import("./pages/tofd-training-certification-course"));
const EddyCurrentTestingLevel2Course = lazy(() => import("./pages/eddy-current-testing-level-2-course"));
const RadiographicTestingLevel2Course = lazy(() => import("./pages/radiographic-testing-level-2-course"));
const MagneticParticleTestingCertificationCourse = lazy(() => import("./pages/magnetic-particle-testing-certification-course"));
const LiquidPenetrantTestingLevel1Course = lazy(() => import("./pages/liquid-penetrant-testing-level-1-course"));
const NdtLevel2RecertificationCourse = lazy(() => import("./pages/ndt-level-2-recertification-course"));
// === End training method course pages 2026-08-07 ===
// New 2026-05 SEO pages: service / comparison / regional
const MflPipelineInspection = lazy(() => import("./pages/services/MflPipelineInspection"));
const CompareAsntVsPcn = lazy(() => import("./pages/compare/AsntVsPcn"));
const CompareApi510VsApi570 = lazy(() => import("./pages/compare/Api510VsApi570"));
const CompareConsultingVsInHouse = lazy(() => import("./pages/compare/ConsultingVsInHouse"));
const Api510India = lazy(() => import("./pages/regional/Api510India"));
const Api570India = lazy(() => import("./pages/regional/Api570India"));
const Api653India = lazy(() => import("./pages/regional/Api653India"));
// ECT Tube Inspection
const EddyCurrentTubeInspection = lazy(() => import("./pages/eddy-current-tube-inspection"));
// Advanced NDT Method Pages
const GuidedWaveTesting = lazy(() => import("./pages/guided-wave-testing"));
const WeldInspection = lazy(() => import("./pages/weld-inspection"));
const AcousticEmissionTesting = lazy(() => import("./pages/acoustic-emission-testing"));
const MagneticFluxLeakageTesting = lazy(() => import("./pages/magnetic-flux-leakage-testing"));
const NDTTechnicianSalary = lazy(() => import("./pages/ndt-technician-salary"));
// 2026-08-09 — level/role-specific salary landing pages. The US salary cluster
// is 2,304 impressions across 177 queries returning 5 clicks, because they all
// funnel into one global guide at position ~9. See src/data/salary-level-pages.ts.
const NdtLevel1Salary = lazy(() => import("./pages/ndt-level-1-salary"));
const NdtLevel2Salary = lazy(() => import("./pages/ndt-level-2-salary"));
const NdtLevel3Salary = lazy(() => import("./pages/ndt-level-3-salary"));
const NdtInspectorSalary = lazy(() => import("./pages/ndt-inspector-salary"));
// 2026-08-09 — national "near me" hub. 883 US impressions were resolving to
// /ndt-training-denver at position 45-90 because no national page existed.
const NdtTrainingNearMe = lazy(() => import("./pages/ndt-training-near-me"));
const SntTc1aEmployerProgram = lazy(() => import("./pages/snt-tc-1a-employer-certification-program"));
// 2026-08-18 — author entity. Every citation-layer byline links here, so without
// this route each byline is a 404. Also the E-E-A-T asset no competitor holds:
// of ten Level III consulting competitors audited, only two named a human at all.
const AuthorAnoopRayavarapu = lazy(() => import("./pages/authors/anoop-rayavarapu"));
// 2026-08-18 — Phase 2 depth pages. One renderer, data in src/data/depth-pages.json,
// so the citation spec is structural rather than a convention each page re-implements.
// Routes below are generated by scripts/build-depth-pages.mjs.
const DepthPage = lazy(() => import("./components/DepthPage"));
// 2026-09-29 SOFTWARE-COMPETITIVE: NDT software alternatives / comparison pages.
const SoftwareComparePage = lazy(() => import("./components/SoftwareCompetitive"));
// 2026-08-20 — the compliance programme. One renderer, data in
// src/data/compliance-pages.json, generated by scripts/build-compliance-pages.mjs.
// A single wildcard route rather than one <Route> per page: the family runs to
// hundreds of pages and listing them individually would be unmaintainable.
const CompliancePage = lazy(() => import("./components/CompliancePage"));
const NDTMethodsComparison = lazy(() => import("./pages/ndt-methods-comparison"));
const NDTCertificationGuide = lazy(() => import("./pages/ndt-certification-guide"));
// Tools
const ToolsHub = lazy(() => import("./pages/tools/index"));
const NDTMethodSelector = lazy(() => import("./pages/tools/ndt-method-selector"));
const CertificationCostCalculator = lazy(() => import("./pages/tools/ndt-certification-cost-calculator"));
const ROICalculator = lazy(() => import("./pages/tools/ndt-roi-calculator"));
const NDTQuickReference = lazy(() => import("./pages/tools/ndt-quick-reference"));
const UltrasonicThicknessCalculator = lazy(() => import("./pages/tools/UltrasonicThicknessCalculator"));
// 2026-10-09 sprint (Day 6): two original calculators.
const UtAngleBeamCalculator = lazy(() => import("./pages/tools/UtAngleBeamCalculator"));
const TofdCalculator = lazy(() => import("./pages/tools/TofdCalculator"));
const SntHoursPlanner = lazy(() => import("./pages/tools/SntHoursPlanner")); // 2026-10-10 §48
const InspectionIntervalCalculator = lazy(() => import("./pages/tools/InspectionIntervalCalculator")); // 2026-10-10 §48
const UltrasonicAscanSimulator = lazy(() => import("./pages/tools/UltrasonicAscanSimulator")); // 2026-10-12 A-scan simulator tool page
const MaritimeSection = lazy(() => import("./pages/MaritimeSection")); // 2026-11-07 maritime inspection section (src/data/maritime-section)
const InspectionSection = lazy(() => import("./pages/InspectionSection")); // 2026-10-18 inspection section (src/data/inspection-section)
const ConsultingSection = lazy(() => import("./pages/ConsultingSection")); // 2026-10-19 Level III consulting topic pages (src/data/consulting-section)
const NdtPracticeTests = lazy(() => import("./pages/NdtPracticeTests")); // 2026-10-16 practice-test hub (src/data/practice-tests)
const NdtTrainingFaq = lazy(() => import("./pages/NdtTrainingFaq")); // 2026-10-18 training FAQ (src/data/training-conversion-2026-10.json)
const SntTc1aEligibility = lazy(() => import("./pages/SntTc1aEligibility")); // 2026-10-18 SNT-TC-1A eligibility checker
const PracticalNdtSimulatorPage = lazy(() => import("./pages/PracticalNdtSimulatorPage")); // 2026-10-17 Practical NDT method + workplace pages (src/data/practical-ndt-simulators-2026-10.mjs)
import { PRACTICAL_SIM_SLUGS } from "./data/practical-ndt-simulator-slugs.mjs";
const CorrosionRateCalculator = lazy(() => import("./pages/tools/CorrosionRateCalculator"));
const SoundVelocityReference = lazy(() => import("./pages/tools/SoundVelocityReference"));
const NDTMethodSelectorNew = lazy(() => import("./pages/tools/NDTMethodSelector"));
const EmbedNDTReference = lazy(() => import("./pages/embed/ndt-reference"));
// Resource Pages
const NDTInspectionChecklist = lazy(() => import("./pages/resources/ndt-inspection-checklist"));
const API653InspectionTemplate = lazy(() => import("./pages/resources/api-653-inspection-template"));
const ASNTLevelIIIStudyGuide = lazy(() => import("./pages/resources/asnt-level-iii-study-guide"));
const NDTProcedureTemplate = lazy(() => import("./pages/resources/ndt-procedure-template"));
const NDTSafetyChecklist = lazy(() => import("./pages/resources/ndt-safety-checklist"));
const TrainingRequirementsMatrix = lazy(() => import("./pages/resources/training-requirements-matrix"));
// Resource Pages — Sprint 2 (May 2026)
const API510InspectionReport = lazy(() => import("./pages/resources/api-510-inspection-report"));
const API570PipingInspectionRecord = lazy(() => import("./pages/resources/api-570-piping-inspection-record"));
const DailyProgressReportDPR = lazy(() => import("./pages/resources/daily-progress-report-dpr"));
const PWHTRecord = lazy(() => import("./pages/resources/pwht-record"));
const RBIWorksheet = lazy(() => import("./pages/resources/rbi-worksheet"));
const CalibrationCertificateTemplate = lazy(() => import("./pages/resources/calibration-certificate-template"));
const WelderQualificationTestWPQR = lazy(() => import("./pages/resources/welder-qualification-test-wpqr"));
const NDTWrittenPracticeTemplate = lazy(() => import("./pages/resources/ndt-written-practice-template"));
const InspectionTestPlanITP = lazy(() => import("./pages/resources/inspection-test-plan-itp"));
const AuditFindingTracker = lazy(() => import("./pages/resources/audit-finding-tracker"));
// Content Pages
const NDTIndustryStatistics = lazy(() => import("./pages/ndt-industry-statistics"));
const UltimateGuideNDT = lazy(() => import("./pages/ultimate-guide-ndt"));
const UltimateGuideAPIInspection = lazy(() => import("./pages/ultimate-guide-api-inspection"));
const NDTStandardsComparison = lazy(() => import("./pages/ndt-standards-comparison"));
const NDTEquipmentGuide = lazy(() => import("./pages/ndt-equipment-guide"));
const NDTLearningPath = lazy(() => import("./pages/ndt-learning-path"));
const CorrosionMapping = lazy(() => import("./pages/corrosion-mapping"));
const DigitalTwinReporting = lazy(() => import("./pages/digital-twin-reporting"));
const CorrosionUnderInsulation = lazy(() => import("./pages/corrosion-under-insulation"));
// Programmatic SEO - Method + Location Pages
const UTHouston = lazy(() => import("./pages/ultrasonic-testing-houston"));
const UTDenver = lazy(() => import("./pages/ultrasonic-testing-denver"));
const UTChicago = lazy(() => import("./pages/ultrasonic-testing-chicago"));
const UTCalgary = lazy(() => import("./pages/ultrasonic-testing-calgary"));
const UTNorway = lazy(() => import("./pages/ultrasonic-testing-norway"));
const UTKuwait = lazy(() => import("./pages/ultrasonic-testing-kuwait"));
const UTAbuDhabi = lazy(() => import("./pages/ultrasonic-testing-abu-dhabi"));
const UTBangalore = lazy(() => import("./pages/ultrasonic-testing-bangalore"));
const UTDelhi = lazy(() => import("./pages/ultrasonic-testing-delhi"));
const UTMumbai = lazy(() => import("./pages/ultrasonic-testing-mumbai"));
const UTQatar = lazy(() => import("./pages/ultrasonic-testing-qatar"));
const RTDubai = lazy(() => import("./pages/radiographic-testing-dubai"));
const RTHouston = lazy(() => import("./pages/radiographic-testing-houston"));
const RTLosAngeles = lazy(() => import("./pages/radiographic-testing-los-angeles"));
const RTSaudiArabia = lazy(() => import("./pages/radiographic-testing-saudi-arabia"));
const RTQatar = lazy(() => import("./pages/radiographic-testing-qatar"));
const RTKuwait = lazy(() => import("./pages/radiographic-testing-kuwait"));
const RTMumbai = lazy(() => import("./pages/radiographic-testing-mumbai"));
const RTChennai = lazy(() => import("./pages/radiographic-testing-chennai"));
const RTUK = lazy(() => import("./pages/radiographic-testing-uk"));
const RTNewOrleans = lazy(() => import("./pages/radiographic-testing-new-orleans"));
const MTSaudiArabia = lazy(() => import("./pages/magnetic-particle-testing-saudi-arabia"));
const MTHouston = lazy(() => import("./pages/magnetic-particle-testing-houston"));
const MTDubai = lazy(() => import("./pages/magnetic-particle-testing-dubai"));
const MTMumbai = lazy(() => import("./pages/magnetic-particle-testing-mumbai"));
const MTSingapore = lazy(() => import("./pages/magnetic-particle-testing-singapore"));
const PTLosAngeles = lazy(() => import("./pages/penetrant-testing-los-angeles"));
const PTHouston = lazy(() => import("./pages/penetrant-testing-houston"));
const PTDubai = lazy(() => import("./pages/penetrant-testing-dubai"));
const PTNewOrleans = lazy(() => import("./pages/penetrant-testing-new-orleans"));
const PTMumbai = lazy(() => import("./pages/penetrant-testing-mumbai"));
const ETSingapore = lazy(() => import("./pages/eddy-current-testing-singapore"));
const ETChennai = lazy(() => import("./pages/eddy-current-testing-chennai"));
const ETHouston = lazy(() => import("./pages/eddy-current-testing-houston"));
const ETDubai = lazy(() => import("./pages/eddy-current-testing-dubai"));
const ETMumbai = lazy(() => import("./pages/eddy-current-testing-mumbai"));
const ETBangalore = lazy(() => import("./pages/eddy-current-testing-bangalore"));
const VTUK = lazy(() => import("./pages/visual-testing-uk"));
const VTHouston = lazy(() => import("./pages/visual-testing-houston"));
const VTDubai = lazy(() => import("./pages/visual-testing-dubai"));
const VTSaudiArabia = lazy(() => import("./pages/visual-testing-saudi-arabia"));
const VTSingapore = lazy(() => import("./pages/visual-testing-singapore"));
// New UT Pages
const UTDubai = lazy(() => import("./pages/ultrasonic-testing-dubai"));
const UTSaudiArabia = lazy(() => import("./pages/ultrasonic-testing-saudi-arabia"));
const UTSingapore = lazy(() => import("./pages/ultrasonic-testing-singapore"));
const UTUK = lazy(() => import("./pages/ultrasonic-testing-uk"));
const UTLosAngeles = lazy(() => import("./pages/ultrasonic-testing-los-angeles"));
const UTNewOrleans = lazy(() => import("./pages/ultrasonic-testing-new-orleans"));
const UTChennai = lazy(() => import("./pages/ultrasonic-testing-chennai"));
// New RT Pages
const RTDenver = lazy(() => import("./pages/radiographic-testing-denver"));
const RTChicago = lazy(() => import("./pages/radiographic-testing-chicago"));
const RTAbuDhabi = lazy(() => import("./pages/radiographic-testing-abu-dhabi"));
const RTBangalore = lazy(() => import("./pages/radiographic-testing-bangalore"));
const RTDelhi = lazy(() => import("./pages/radiographic-testing-delhi"));
const RTSingapore = lazy(() => import("./pages/radiographic-testing-singapore"));
const RTNorway = lazy(() => import("./pages/radiographic-testing-norway"));
const RTCalgary = lazy(() => import("./pages/radiographic-testing-calgary"));
// New MT Pages
const MTLosAngeles = lazy(() => import("./pages/magnetic-particle-testing-los-angeles"));
const MTNewOrleans = lazy(() => import("./pages/magnetic-particle-testing-new-orleans"));
const MTDenver = lazy(() => import("./pages/magnetic-particle-testing-denver"));
const MTChicago = lazy(() => import("./pages/magnetic-particle-testing-chicago"));
const MTQatar = lazy(() => import("./pages/magnetic-particle-testing-qatar"));
const MTKuwait = lazy(() => import("./pages/magnetic-particle-testing-kuwait"));
const MTAbuDhabi = lazy(() => import("./pages/magnetic-particle-testing-abu-dhabi"));
const MTChennai = lazy(() => import("./pages/magnetic-particle-testing-chennai"));
const MTBangalore = lazy(() => import("./pages/magnetic-particle-testing-bangalore"));
const MTDelhi = lazy(() => import("./pages/magnetic-particle-testing-delhi"));
const MTUK = lazy(() => import("./pages/magnetic-particle-testing-uk"));
const MTNorway = lazy(() => import("./pages/magnetic-particle-testing-norway"));
const MTCalgary = lazy(() => import("./pages/magnetic-particle-testing-calgary"));
// New PT Pages
const PTSaudiArabia = lazy(() => import("./pages/penetrant-testing-saudi-arabia"));
const PTQatar = lazy(() => import("./pages/penetrant-testing-qatar"));
const PTKuwait = lazy(() => import("./pages/penetrant-testing-kuwait"));
const PTAbuDhabi = lazy(() => import("./pages/penetrant-testing-abu-dhabi"));
const PTChennai = lazy(() => import("./pages/penetrant-testing-chennai"));
const PTBangalore = lazy(() => import("./pages/penetrant-testing-bangalore"));
const PTDelhi = lazy(() => import("./pages/penetrant-testing-delhi"));
const PTSingapore = lazy(() => import("./pages/penetrant-testing-singapore"));
const PTUK = lazy(() => import("./pages/penetrant-testing-uk"));
const PTNorway = lazy(() => import("./pages/penetrant-testing-norway"));
const PTCalgary = lazy(() => import("./pages/penetrant-testing-calgary"));
const PTDenver = lazy(() => import("./pages/penetrant-testing-denver"));
const PTChicago = lazy(() => import("./pages/penetrant-testing-chicago"));
// New ET Pages
const ETLosAngeles = lazy(() => import("./pages/eddy-current-testing-los-angeles"));
const ETNewOrleans = lazy(() => import("./pages/eddy-current-testing-new-orleans"));
const ETDenver = lazy(() => import("./pages/eddy-current-testing-denver"));
const ETChicago = lazy(() => import("./pages/eddy-current-testing-chicago"));
const ETSaudiArabia = lazy(() => import("./pages/eddy-current-testing-saudi-arabia"));
const ETQatar = lazy(() => import("./pages/eddy-current-testing-qatar"));
const ETKuwait = lazy(() => import("./pages/eddy-current-testing-kuwait"));
const ETAbuDhabi = lazy(() => import("./pages/eddy-current-testing-abu-dhabi"));
const ETDelhi = lazy(() => import("./pages/eddy-current-testing-delhi"));
const ETUK = lazy(() => import("./pages/eddy-current-testing-uk"));
const ETNorway = lazy(() => import("./pages/eddy-current-testing-norway"));
const ETCalgary = lazy(() => import("./pages/eddy-current-testing-calgary"));
// New VT Pages
const VTLosAngeles = lazy(() => import("./pages/visual-testing-los-angeles"));
const VTNewOrleans = lazy(() => import("./pages/visual-testing-new-orleans"));
const VTDenver = lazy(() => import("./pages/visual-testing-denver"));
const VTChicago = lazy(() => import("./pages/visual-testing-chicago"));
const VTQatar = lazy(() => import("./pages/visual-testing-qatar"));
const VTKuwait = lazy(() => import("./pages/visual-testing-kuwait"));
const VTAbuDhabi = lazy(() => import("./pages/visual-testing-abu-dhabi"));
const VTMumbai = lazy(() => import("./pages/visual-testing-mumbai"));
const VTChennai = lazy(() => import("./pages/visual-testing-chennai"));
const VTBangalore = lazy(() => import("./pages/visual-testing-bangalore"));
const VTDelhi = lazy(() => import("./pages/visual-testing-delhi"));
const VTNorway = lazy(() => import("./pages/visual-testing-norway"));
const VTCalgary = lazy(() => import("./pages/visual-testing-calgary"));
// Industry+Service Combo Pages
const OilGasNDTTraining = lazy(() => import("./pages/oil-gas-ndt-training"));
const AerospaceNDTTraining = lazy(() => import("./pages/aerospace-ndt-training"));
const PowerGenerationNDTTraining = lazy(() => import("./pages/power-generation-ndt-training"));
// Training Location Pages
const NDTTrainingUSA = lazy(() => import("./pages/ndt-training-usa"));
const NDTTrainingDubai = lazy(() => import("./pages/ndt-training-dubai"));
const NDTTrainingSingapore = lazy(() => import("./pages/ndt-training-singapore"));
const NDTTrainingJakarta = lazy(() => import("./pages/ndt-training-jakarta"));
const ErpModulesHub = lazy(() => import("./pages/ErpModulesHub"));
const ErpIndustriesHub = lazy(() => import("./pages/ErpIndustriesHub"));
const FreeTrial = lazy(() => import("./pages/FreeTrial"));
const ArNdtErpSaudiArabia = lazy(() => import("./pages/i18n/ar-ndt-erp-saudi-arabia"));
const ArNdtErpDubai = lazy(() => import("./pages/i18n/ar-ndt-erp-dubai"));
const ArNdtErpRiyadh = lazy(() => import("./pages/i18n/ar-ndt-erp-riyadh"));
const ArNdtErpAbuDhabi = lazy(() => import("./pages/i18n/ar-ndt-erp-abu-dhabi"));
const ArNdtErpSolution = lazy(() => import("./pages/i18n/ar-ndt-erp-solution"));
const EsNdtErpMexicoCity = lazy(() => import("./pages/i18n/es-ndt-erp-mexico-city"));
const EsNdtErpSaoPaulo = lazy(() => import("./pages/i18n/es-ndt-erp-sao-paulo"));
const EsNdtErpBuenosAires = lazy(() => import("./pages/i18n/es-ndt-erp-buenos-aires"));
const EsNdtErpBogota = lazy(() => import("./pages/i18n/es-ndt-erp-bogota"));
const EsNdtErpSolution = lazy(() => import("./pages/i18n/es-ndt-erp-solution"));
const CaseStudiesHub = lazy(() => import("./pages/CaseStudiesHub"));
// 2026-10-11 (owner): the 12 ERP "case studies" and /case-studies/legacy were retired (301 to /case-studies in vercel.json).
const CaseStoryPage = lazy(() => import("./pages/CaseStoryPage")); // §53 case stories from completed engagements
// === STANDARDS REFERENCE HUB (2026-05) ===
const StandardsHub = lazy(() => import("./pages/StandardsHub"));
const StandardDetail = lazy(() => import("./pages/StandardDetail"));
const ErpIndCity_ndt_inspection_companies_riyadh = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-riyadh"));
const ErpIndCity_ndt_inspection_companies_jubail = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-jubail"));
const ErpIndCity_ndt_inspection_companies_yanbu = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-yanbu"));
const ErpIndCity_ndt_inspection_companies_kuwait = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-kuwait"));
const ErpIndCity_ndt_inspection_companies_muscat = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-muscat"));
const ErpIndCity_ndt_inspection_companies_sharjah = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-sharjah"));
const ErpIndCity_ndt_inspection_companies_port_harcourt = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-port-harcourt"));
const ErpIndCity_ndt_inspection_companies_edmonton = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-edmonton"));
const ErpIndCity_ndt_inspection_companies_toronto = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-toronto"));
const ErpIndCity_ndt_inspection_companies_vancouver = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-vancouver"));
const ErpIndCity_ndt_inspection_companies_sao_paulo = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-sao-paulo"));
const ErpIndCity_ndt_inspection_companies_rio_de_janeiro = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-rio-de-janeiro"));
const ErpIndCity_ndt_inspection_companies_mexico_city = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-mexico-city"));
const ErpIndCity_ndt_inspection_companies_bangkok = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-bangkok"));
const ErpIndCity_ndt_inspection_companies_ho_chi_minh = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-ho-chi-minh"));
const ErpIndCity_calibration_laboratories_riyadh = lazy(() => import("./pages/erp-industries/calibration-laboratories-riyadh"));
const ErpIndCity_calibration_laboratories_jubail = lazy(() => import("./pages/erp-industries/calibration-laboratories-jubail"));
const ErpIndCity_calibration_laboratories_yanbu = lazy(() => import("./pages/erp-industries/calibration-laboratories-yanbu"));
const ErpIndCity_calibration_laboratories_kuwait = lazy(() => import("./pages/erp-industries/calibration-laboratories-kuwait"));
const ErpIndCity_calibration_laboratories_muscat = lazy(() => import("./pages/erp-industries/calibration-laboratories-muscat"));
const ErpIndCity_calibration_laboratories_sharjah = lazy(() => import("./pages/erp-industries/calibration-laboratories-sharjah"));
const ErpIndCity_calibration_laboratories_port_harcourt = lazy(() => import("./pages/erp-industries/calibration-laboratories-port-harcourt"));
const ErpIndCity_calibration_laboratories_edmonton = lazy(() => import("./pages/erp-industries/calibration-laboratories-edmonton"));
const ErpIndCity_calibration_laboratories_toronto = lazy(() => import("./pages/erp-industries/calibration-laboratories-toronto"));
const ErpIndCity_calibration_laboratories_vancouver = lazy(() => import("./pages/erp-industries/calibration-laboratories-vancouver"));
const ErpIndCity_calibration_laboratories_sao_paulo = lazy(() => import("./pages/erp-industries/calibration-laboratories-sao-paulo"));
const ErpIndCity_calibration_laboratories_rio_de_janeiro = lazy(() => import("./pages/erp-industries/calibration-laboratories-rio-de-janeiro"));
const ErpIndCity_calibration_laboratories_mexico_city = lazy(() => import("./pages/erp-industries/calibration-laboratories-mexico-city"));
const ErpIndCity_calibration_laboratories_bangkok = lazy(() => import("./pages/erp-industries/calibration-laboratories-bangkok"));
const ErpIndCity_calibration_laboratories_ho_chi_minh = lazy(() => import("./pages/erp-industries/calibration-laboratories-ho-chi-minh"));
const ErpIndCity_welding_fabrication_shops_riyadh = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-riyadh"));
const ErpIndCity_welding_fabrication_shops_jubail = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-jubail"));
const ErpIndCity_welding_fabrication_shops_yanbu = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-yanbu"));
const ErpIndCity_welding_fabrication_shops_kuwait = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-kuwait"));
const ErpIndCity_welding_fabrication_shops_muscat = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-muscat"));
const ErpIndCity_welding_fabrication_shops_sharjah = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-sharjah"));
const ErpIndCity_welding_fabrication_shops_port_harcourt = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-port-harcourt"));
const ErpIndCity_welding_fabrication_shops_edmonton = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-edmonton"));
const ErpIndCity_welding_fabrication_shops_toronto = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-toronto"));
const ErpIndCity_welding_fabrication_shops_vancouver = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-vancouver"));
const ErpIndCity_welding_fabrication_shops_sao_paulo = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-sao-paulo"));
const ErpIndCity_welding_fabrication_shops_rio_de_janeiro = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-rio-de-janeiro"));
const ErpIndCity_welding_fabrication_shops_mexico_city = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-mexico-city"));
const ErpIndCity_welding_fabrication_shops_bangkok = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-bangkok"));
const ErpIndCity_welding_fabrication_shops_ho_chi_minh = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-ho-chi-minh"));
const ErpIndCity_marine_survey_companies_riyadh = lazy(() => import("./pages/erp-industries/marine-survey-companies-riyadh"));
const ErpIndCity_marine_survey_companies_jubail = lazy(() => import("./pages/erp-industries/marine-survey-companies-jubail"));
const ErpIndCity_marine_survey_companies_yanbu = lazy(() => import("./pages/erp-industries/marine-survey-companies-yanbu"));
const ErpIndCity_marine_survey_companies_kuwait = lazy(() => import("./pages/erp-industries/marine-survey-companies-kuwait"));
const ErpIndCity_marine_survey_companies_muscat = lazy(() => import("./pages/erp-industries/marine-survey-companies-muscat"));
const ErpIndCity_marine_survey_companies_sharjah = lazy(() => import("./pages/erp-industries/marine-survey-companies-sharjah"));
const ErpIndCity_marine_survey_companies_port_harcourt = lazy(() => import("./pages/erp-industries/marine-survey-companies-port-harcourt"));
const ErpIndCity_marine_survey_companies_edmonton = lazy(() => import("./pages/erp-industries/marine-survey-companies-edmonton"));
const ErpIndCity_marine_survey_companies_toronto = lazy(() => import("./pages/erp-industries/marine-survey-companies-toronto"));
const ErpIndCity_marine_survey_companies_vancouver = lazy(() => import("./pages/erp-industries/marine-survey-companies-vancouver"));
const ErpIndCity_marine_survey_companies_sao_paulo = lazy(() => import("./pages/erp-industries/marine-survey-companies-sao-paulo"));
const ErpIndCity_marine_survey_companies_rio_de_janeiro = lazy(() => import("./pages/erp-industries/marine-survey-companies-rio-de-janeiro"));
const ErpIndCity_marine_survey_companies_mexico_city = lazy(() => import("./pages/erp-industries/marine-survey-companies-mexico-city"));
const ErpIndCity_marine_survey_companies_bangkok = lazy(() => import("./pages/erp-industries/marine-survey-companies-bangkok"));
const ErpIndCity_marine_survey_companies_ho_chi_minh = lazy(() => import("./pages/erp-industries/marine-survey-companies-ho-chi-minh"));
const ErpIndCity_pipeline_integrity_services_riyadh = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-riyadh"));
const ErpIndCity_pipeline_integrity_services_jubail = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-jubail"));
const ErpIndCity_pipeline_integrity_services_yanbu = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-yanbu"));
const ErpIndCity_pipeline_integrity_services_kuwait = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-kuwait"));
const ErpIndCity_pipeline_integrity_services_muscat = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-muscat"));
const ErpIndCity_pipeline_integrity_services_sharjah = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-sharjah"));
const ErpIndCity_pipeline_integrity_services_port_harcourt = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-port-harcourt"));
const ErpIndCity_pipeline_integrity_services_edmonton = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-edmonton"));
const ErpIndCity_pipeline_integrity_services_toronto = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-toronto"));
const ErpIndCity_pipeline_integrity_services_vancouver = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-vancouver"));
const ErpIndCity_pipeline_integrity_services_sao_paulo = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-sao-paulo"));
const ErpIndCity_pipeline_integrity_services_rio_de_janeiro = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-rio-de-janeiro"));
const ErpIndCity_pipeline_integrity_services_mexico_city = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-mexico-city"));
const ErpIndCity_pipeline_integrity_services_bangkok = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-bangkok"));
const ErpIndCity_pipeline_integrity_services_ho_chi_minh = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-ho-chi-minh"));
const ErpIndCity_aerospace_quality_control_riyadh = lazy(() => import("./pages/erp-industries/aerospace-quality-control-riyadh"));
const ErpIndCity_aerospace_quality_control_jubail = lazy(() => import("./pages/erp-industries/aerospace-quality-control-jubail"));
const ErpIndCity_aerospace_quality_control_yanbu = lazy(() => import("./pages/erp-industries/aerospace-quality-control-yanbu"));
const ErpIndCity_aerospace_quality_control_kuwait = lazy(() => import("./pages/erp-industries/aerospace-quality-control-kuwait"));
const ErpIndCity_aerospace_quality_control_muscat = lazy(() => import("./pages/erp-industries/aerospace-quality-control-muscat"));
const ErpIndCity_aerospace_quality_control_sharjah = lazy(() => import("./pages/erp-industries/aerospace-quality-control-sharjah"));
const ErpIndCity_aerospace_quality_control_port_harcourt = lazy(() => import("./pages/erp-industries/aerospace-quality-control-port-harcourt"));
const ErpIndCity_aerospace_quality_control_edmonton = lazy(() => import("./pages/erp-industries/aerospace-quality-control-edmonton"));
const ErpIndCity_aerospace_quality_control_toronto = lazy(() => import("./pages/erp-industries/aerospace-quality-control-toronto"));
const ErpIndCity_aerospace_quality_control_vancouver = lazy(() => import("./pages/erp-industries/aerospace-quality-control-vancouver"));
const ErpIndCity_aerospace_quality_control_sao_paulo = lazy(() => import("./pages/erp-industries/aerospace-quality-control-sao-paulo"));
const ErpIndCity_aerospace_quality_control_rio_de_janeiro = lazy(() => import("./pages/erp-industries/aerospace-quality-control-rio-de-janeiro"));
const ErpIndCity_aerospace_quality_control_mexico_city = lazy(() => import("./pages/erp-industries/aerospace-quality-control-mexico-city"));
const ErpIndCity_aerospace_quality_control_bangkok = lazy(() => import("./pages/erp-industries/aerospace-quality-control-bangkok"));
const ErpIndCity_aerospace_quality_control_ho_chi_minh = lazy(() => import("./pages/erp-industries/aerospace-quality-control-ho-chi-minh"));
const ErpIndCity_metrology_laboratories_riyadh = lazy(() => import("./pages/erp-industries/metrology-laboratories-riyadh"));
const ErpIndCity_metrology_laboratories_jubail = lazy(() => import("./pages/erp-industries/metrology-laboratories-jubail"));
const ErpIndCity_metrology_laboratories_yanbu = lazy(() => import("./pages/erp-industries/metrology-laboratories-yanbu"));
const ErpIndCity_metrology_laboratories_kuwait = lazy(() => import("./pages/erp-industries/metrology-laboratories-kuwait"));
const ErpIndCity_metrology_laboratories_muscat = lazy(() => import("./pages/erp-industries/metrology-laboratories-muscat"));
const ErpIndCity_metrology_laboratories_sharjah = lazy(() => import("./pages/erp-industries/metrology-laboratories-sharjah"));
const ErpIndCity_metrology_laboratories_port_harcourt = lazy(() => import("./pages/erp-industries/metrology-laboratories-port-harcourt"));
const ErpIndCity_metrology_laboratories_edmonton = lazy(() => import("./pages/erp-industries/metrology-laboratories-edmonton"));
const ErpIndCity_metrology_laboratories_toronto = lazy(() => import("./pages/erp-industries/metrology-laboratories-toronto"));
const ErpIndCity_metrology_laboratories_vancouver = lazy(() => import("./pages/erp-industries/metrology-laboratories-vancouver"));
const ErpIndCity_metrology_laboratories_sao_paulo = lazy(() => import("./pages/erp-industries/metrology-laboratories-sao-paulo"));
const ErpIndCity_metrology_laboratories_rio_de_janeiro = lazy(() => import("./pages/erp-industries/metrology-laboratories-rio-de-janeiro"));
const ErpIndCity_metrology_laboratories_mexico_city = lazy(() => import("./pages/erp-industries/metrology-laboratories-mexico-city"));
const ErpIndCity_metrology_laboratories_bangkok = lazy(() => import("./pages/erp-industries/metrology-laboratories-bangkok"));
const ErpIndCity_metrology_laboratories_ho_chi_minh = lazy(() => import("./pages/erp-industries/metrology-laboratories-ho-chi-minh"));
const ErpIndCity_industrial_coatings_inspection_riyadh = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-riyadh"));
const ErpIndCity_industrial_coatings_inspection_jubail = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-jubail"));
const ErpIndCity_industrial_coatings_inspection_yanbu = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-yanbu"));
const ErpIndCity_industrial_coatings_inspection_kuwait = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-kuwait"));
const ErpIndCity_industrial_coatings_inspection_muscat = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-muscat"));
const ErpIndCity_industrial_coatings_inspection_sharjah = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-sharjah"));
const ErpIndCity_industrial_coatings_inspection_port_harcourt = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-port-harcourt"));
const ErpIndCity_industrial_coatings_inspection_edmonton = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-edmonton"));
const ErpIndCity_industrial_coatings_inspection_toronto = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-toronto"));
const ErpIndCity_industrial_coatings_inspection_vancouver = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-vancouver"));
const ErpIndCity_industrial_coatings_inspection_sao_paulo = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-sao-paulo"));
const ErpIndCity_industrial_coatings_inspection_rio_de_janeiro = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-rio-de-janeiro"));
const ErpIndCity_industrial_coatings_inspection_mexico_city = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-mexico-city"));
const ErpIndCity_industrial_coatings_inspection_bangkok = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-bangkok"));
const ErpIndCity_industrial_coatings_inspection_ho_chi_minh = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-ho-chi-minh"));
const ErpIndCity_construction_quality_assurance_riyadh = lazy(() => import("./pages/erp-industries/construction-quality-assurance-riyadh"));
const ErpIndCity_construction_quality_assurance_jubail = lazy(() => import("./pages/erp-industries/construction-quality-assurance-jubail"));
const ErpIndCity_construction_quality_assurance_yanbu = lazy(() => import("./pages/erp-industries/construction-quality-assurance-yanbu"));
const ErpIndCity_construction_quality_assurance_kuwait = lazy(() => import("./pages/erp-industries/construction-quality-assurance-kuwait"));
const ErpIndCity_construction_quality_assurance_muscat = lazy(() => import("./pages/erp-industries/construction-quality-assurance-muscat"));
const ErpIndCity_construction_quality_assurance_sharjah = lazy(() => import("./pages/erp-industries/construction-quality-assurance-sharjah"));
const ErpIndCity_construction_quality_assurance_port_harcourt = lazy(() => import("./pages/erp-industries/construction-quality-assurance-port-harcourt"));
const ErpIndCity_construction_quality_assurance_edmonton = lazy(() => import("./pages/erp-industries/construction-quality-assurance-edmonton"));
const ErpIndCity_construction_quality_assurance_toronto = lazy(() => import("./pages/erp-industries/construction-quality-assurance-toronto"));
const ErpIndCity_construction_quality_assurance_vancouver = lazy(() => import("./pages/erp-industries/construction-quality-assurance-vancouver"));
const ErpIndCity_construction_quality_assurance_sao_paulo = lazy(() => import("./pages/erp-industries/construction-quality-assurance-sao-paulo"));
const ErpIndCity_construction_quality_assurance_rio_de_janeiro = lazy(() => import("./pages/erp-industries/construction-quality-assurance-rio-de-janeiro"));
const ErpIndCity_construction_quality_assurance_mexico_city = lazy(() => import("./pages/erp-industries/construction-quality-assurance-mexico-city"));
const ErpIndCity_construction_quality_assurance_bangkok = lazy(() => import("./pages/erp-industries/construction-quality-assurance-bangkok"));
const ErpIndCity_construction_quality_assurance_ho_chi_minh = lazy(() => import("./pages/erp-industries/construction-quality-assurance-ho-chi-minh"));
const ErpIndCity_geotechnical_engineering_riyadh = lazy(() => import("./pages/erp-industries/geotechnical-engineering-riyadh"));
const ErpIndCity_geotechnical_engineering_jubail = lazy(() => import("./pages/erp-industries/geotechnical-engineering-jubail"));
const ErpIndCity_geotechnical_engineering_yanbu = lazy(() => import("./pages/erp-industries/geotechnical-engineering-yanbu"));
const ErpIndCity_geotechnical_engineering_kuwait = lazy(() => import("./pages/erp-industries/geotechnical-engineering-kuwait"));
const ErpIndCity_geotechnical_engineering_muscat = lazy(() => import("./pages/erp-industries/geotechnical-engineering-muscat"));
const ErpIndCity_geotechnical_engineering_sharjah = lazy(() => import("./pages/erp-industries/geotechnical-engineering-sharjah"));
const ErpIndCity_geotechnical_engineering_port_harcourt = lazy(() => import("./pages/erp-industries/geotechnical-engineering-port-harcourt"));
const ErpIndCity_geotechnical_engineering_edmonton = lazy(() => import("./pages/erp-industries/geotechnical-engineering-edmonton"));
const ErpIndCity_geotechnical_engineering_toronto = lazy(() => import("./pages/erp-industries/geotechnical-engineering-toronto"));
const ErpIndCity_geotechnical_engineering_vancouver = lazy(() => import("./pages/erp-industries/geotechnical-engineering-vancouver"));
const ErpIndCity_geotechnical_engineering_sao_paulo = lazy(() => import("./pages/erp-industries/geotechnical-engineering-sao-paulo"));
const ErpIndCity_geotechnical_engineering_rio_de_janeiro = lazy(() => import("./pages/erp-industries/geotechnical-engineering-rio-de-janeiro"));
const ErpIndCity_geotechnical_engineering_mexico_city = lazy(() => import("./pages/erp-industries/geotechnical-engineering-mexico-city"));
const ErpIndCity_geotechnical_engineering_bangkok = lazy(() => import("./pages/erp-industries/geotechnical-engineering-bangkok"));
const ErpIndCity_geotechnical_engineering_ho_chi_minh = lazy(() => import("./pages/erp-industries/geotechnical-engineering-ho-chi-minh"));
const ErpIndCity_environmental_testing_labs_riyadh = lazy(() => import("./pages/erp-industries/environmental-testing-labs-riyadh"));
const ErpIndCity_environmental_testing_labs_jubail = lazy(() => import("./pages/erp-industries/environmental-testing-labs-jubail"));
const ErpIndCity_environmental_testing_labs_yanbu = lazy(() => import("./pages/erp-industries/environmental-testing-labs-yanbu"));
const ErpIndCity_environmental_testing_labs_kuwait = lazy(() => import("./pages/erp-industries/environmental-testing-labs-kuwait"));
const ErpIndCity_environmental_testing_labs_muscat = lazy(() => import("./pages/erp-industries/environmental-testing-labs-muscat"));
const ErpIndCity_environmental_testing_labs_sharjah = lazy(() => import("./pages/erp-industries/environmental-testing-labs-sharjah"));
const ErpIndCity_environmental_testing_labs_port_harcourt = lazy(() => import("./pages/erp-industries/environmental-testing-labs-port-harcourt"));
const ErpIndCity_environmental_testing_labs_edmonton = lazy(() => import("./pages/erp-industries/environmental-testing-labs-edmonton"));
const ErpIndCity_environmental_testing_labs_toronto = lazy(() => import("./pages/erp-industries/environmental-testing-labs-toronto"));
const ErpIndCity_environmental_testing_labs_vancouver = lazy(() => import("./pages/erp-industries/environmental-testing-labs-vancouver"));
const ErpIndCity_environmental_testing_labs_sao_paulo = lazy(() => import("./pages/erp-industries/environmental-testing-labs-sao-paulo"));
const ErpIndCity_environmental_testing_labs_rio_de_janeiro = lazy(() => import("./pages/erp-industries/environmental-testing-labs-rio-de-janeiro"));
const ErpIndCity_environmental_testing_labs_mexico_city = lazy(() => import("./pages/erp-industries/environmental-testing-labs-mexico-city"));
const ErpIndCity_environmental_testing_labs_bangkok = lazy(() => import("./pages/erp-industries/environmental-testing-labs-bangkok"));
const ErpIndCity_environmental_testing_labs_ho_chi_minh = lazy(() => import("./pages/erp-industries/environmental-testing-labs-ho-chi-minh"));
const ErpIndCity_oilfield_services_riyadh = lazy(() => import("./pages/erp-industries/oilfield-services-riyadh"));
const ErpIndCity_oilfield_services_jubail = lazy(() => import("./pages/erp-industries/oilfield-services-jubail"));
const ErpIndCity_oilfield_services_yanbu = lazy(() => import("./pages/erp-industries/oilfield-services-yanbu"));
const ErpIndCity_oilfield_services_kuwait = lazy(() => import("./pages/erp-industries/oilfield-services-kuwait"));
const ErpIndCity_oilfield_services_muscat = lazy(() => import("./pages/erp-industries/oilfield-services-muscat"));
const ErpIndCity_oilfield_services_sharjah = lazy(() => import("./pages/erp-industries/oilfield-services-sharjah"));
const ErpIndCity_oilfield_services_port_harcourt = lazy(() => import("./pages/erp-industries/oilfield-services-port-harcourt"));
const ErpIndCity_oilfield_services_edmonton = lazy(() => import("./pages/erp-industries/oilfield-services-edmonton"));
const ErpIndCity_oilfield_services_toronto = lazy(() => import("./pages/erp-industries/oilfield-services-toronto"));
const ErpIndCity_oilfield_services_vancouver = lazy(() => import("./pages/erp-industries/oilfield-services-vancouver"));
const ErpIndCity_oilfield_services_sao_paulo = lazy(() => import("./pages/erp-industries/oilfield-services-sao-paulo"));
const ErpIndCity_oilfield_services_rio_de_janeiro = lazy(() => import("./pages/erp-industries/oilfield-services-rio-de-janeiro"));
const ErpIndCity_oilfield_services_mexico_city = lazy(() => import("./pages/erp-industries/oilfield-services-mexico-city"));
const ErpIndCity_oilfield_services_bangkok = lazy(() => import("./pages/erp-industries/oilfield-services-bangkok"));
const ErpIndCity_oilfield_services_ho_chi_minh = lazy(() => import("./pages/erp-industries/oilfield-services-ho-chi-minh"));
const ErpMC_certification_tracking_riyadh = lazy(() => import("./pages/erp-modules/certification-tracking-riyadh"));
const ErpMC_certification_tracking_jubail = lazy(() => import("./pages/erp-modules/certification-tracking-jubail"));
const ErpMC_certification_tracking_yanbu = lazy(() => import("./pages/erp-modules/certification-tracking-yanbu"));
const ErpMC_certification_tracking_kuwait = lazy(() => import("./pages/erp-modules/certification-tracking-kuwait"));
const ErpMC_certification_tracking_muscat = lazy(() => import("./pages/erp-modules/certification-tracking-muscat"));
const ErpMC_certification_tracking_sharjah = lazy(() => import("./pages/erp-modules/certification-tracking-sharjah"));
const ErpMC_certification_tracking_port_harcourt = lazy(() => import("./pages/erp-modules/certification-tracking-port-harcourt"));
const ErpMC_certification_tracking_edmonton = lazy(() => import("./pages/erp-modules/certification-tracking-edmonton"));
const ErpMC_certification_tracking_toronto = lazy(() => import("./pages/erp-modules/certification-tracking-toronto"));
const ErpMC_certification_tracking_vancouver = lazy(() => import("./pages/erp-modules/certification-tracking-vancouver"));
const ErpMC_certification_tracking_sao_paulo = lazy(() => import("./pages/erp-modules/certification-tracking-sao-paulo"));
const ErpMC_certification_tracking_rio_de_janeiro = lazy(() => import("./pages/erp-modules/certification-tracking-rio-de-janeiro"));
const ErpMC_certification_tracking_mexico_city = lazy(() => import("./pages/erp-modules/certification-tracking-mexico-city"));
const ErpMC_certification_tracking_bangkok = lazy(() => import("./pages/erp-modules/certification-tracking-bangkok"));
const ErpMC_certification_tracking_ho_chi_minh = lazy(() => import("./pages/erp-modules/certification-tracking-ho-chi-minh"));
const ErpMC_work_order_management_riyadh = lazy(() => import("./pages/erp-modules/work-order-management-riyadh"));
const ErpMC_work_order_management_jubail = lazy(() => import("./pages/erp-modules/work-order-management-jubail"));
const ErpMC_work_order_management_yanbu = lazy(() => import("./pages/erp-modules/work-order-management-yanbu"));
const ErpMC_work_order_management_kuwait = lazy(() => import("./pages/erp-modules/work-order-management-kuwait"));
const ErpMC_work_order_management_muscat = lazy(() => import("./pages/erp-modules/work-order-management-muscat"));
const ErpMC_work_order_management_sharjah = lazy(() => import("./pages/erp-modules/work-order-management-sharjah"));
const ErpMC_work_order_management_port_harcourt = lazy(() => import("./pages/erp-modules/work-order-management-port-harcourt"));
const ErpMC_work_order_management_edmonton = lazy(() => import("./pages/erp-modules/work-order-management-edmonton"));
const ErpMC_work_order_management_toronto = lazy(() => import("./pages/erp-modules/work-order-management-toronto"));
const ErpMC_work_order_management_vancouver = lazy(() => import("./pages/erp-modules/work-order-management-vancouver"));
const ErpMC_work_order_management_sao_paulo = lazy(() => import("./pages/erp-modules/work-order-management-sao-paulo"));
const ErpMC_work_order_management_rio_de_janeiro = lazy(() => import("./pages/erp-modules/work-order-management-rio-de-janeiro"));
const ErpMC_work_order_management_mexico_city = lazy(() => import("./pages/erp-modules/work-order-management-mexico-city"));
const ErpMC_work_order_management_bangkok = lazy(() => import("./pages/erp-modules/work-order-management-bangkok"));
const ErpMC_work_order_management_ho_chi_minh = lazy(() => import("./pages/erp-modules/work-order-management-ho-chi-minh"));
const ErpMC_inspection_scheduling_riyadh = lazy(() => import("./pages/erp-modules/inspection-scheduling-riyadh"));
const ErpMC_inspection_scheduling_jubail = lazy(() => import("./pages/erp-modules/inspection-scheduling-jubail"));
const ErpMC_inspection_scheduling_yanbu = lazy(() => import("./pages/erp-modules/inspection-scheduling-yanbu"));
const ErpMC_inspection_scheduling_kuwait = lazy(() => import("./pages/erp-modules/inspection-scheduling-kuwait"));
const ErpMC_inspection_scheduling_muscat = lazy(() => import("./pages/erp-modules/inspection-scheduling-muscat"));
const ErpMC_inspection_scheduling_sharjah = lazy(() => import("./pages/erp-modules/inspection-scheduling-sharjah"));
const ErpMC_inspection_scheduling_port_harcourt = lazy(() => import("./pages/erp-modules/inspection-scheduling-port-harcourt"));
const ErpMC_inspection_scheduling_edmonton = lazy(() => import("./pages/erp-modules/inspection-scheduling-edmonton"));
const ErpMC_inspection_scheduling_toronto = lazy(() => import("./pages/erp-modules/inspection-scheduling-toronto"));
const ErpMC_inspection_scheduling_vancouver = lazy(() => import("./pages/erp-modules/inspection-scheduling-vancouver"));
const ErpMC_inspection_scheduling_sao_paulo = lazy(() => import("./pages/erp-modules/inspection-scheduling-sao-paulo"));
const ErpMC_inspection_scheduling_rio_de_janeiro = lazy(() => import("./pages/erp-modules/inspection-scheduling-rio-de-janeiro"));
const ErpMC_inspection_scheduling_mexico_city = lazy(() => import("./pages/erp-modules/inspection-scheduling-mexico-city"));
const ErpMC_inspection_scheduling_bangkok = lazy(() => import("./pages/erp-modules/inspection-scheduling-bangkok"));
const ErpMC_inspection_scheduling_ho_chi_minh = lazy(() => import("./pages/erp-modules/inspection-scheduling-ho-chi-minh"));
const ErpMC_calibration_management_riyadh = lazy(() => import("./pages/erp-modules/calibration-management-riyadh"));
const ErpMC_calibration_management_jubail = lazy(() => import("./pages/erp-modules/calibration-management-jubail"));
const ErpMC_calibration_management_yanbu = lazy(() => import("./pages/erp-modules/calibration-management-yanbu"));
const ErpMC_calibration_management_kuwait = lazy(() => import("./pages/erp-modules/calibration-management-kuwait"));
const ErpMC_calibration_management_muscat = lazy(() => import("./pages/erp-modules/calibration-management-muscat"));
const ErpMC_calibration_management_sharjah = lazy(() => import("./pages/erp-modules/calibration-management-sharjah"));
const ErpMC_calibration_management_port_harcourt = lazy(() => import("./pages/erp-modules/calibration-management-port-harcourt"));
const ErpMC_calibration_management_edmonton = lazy(() => import("./pages/erp-modules/calibration-management-edmonton"));
const ErpMC_calibration_management_toronto = lazy(() => import("./pages/erp-modules/calibration-management-toronto"));
const ErpMC_calibration_management_vancouver = lazy(() => import("./pages/erp-modules/calibration-management-vancouver"));
const ErpMC_calibration_management_sao_paulo = lazy(() => import("./pages/erp-modules/calibration-management-sao-paulo"));
const ErpMC_calibration_management_rio_de_janeiro = lazy(() => import("./pages/erp-modules/calibration-management-rio-de-janeiro"));
const ErpMC_calibration_management_mexico_city = lazy(() => import("./pages/erp-modules/calibration-management-mexico-city"));
const ErpMC_calibration_management_bangkok = lazy(() => import("./pages/erp-modules/calibration-management-bangkok"));
const ErpMC_calibration_management_ho_chi_minh = lazy(() => import("./pages/erp-modules/calibration-management-ho-chi-minh"));
const ErpMC_corrosion_tracking_riyadh = lazy(() => import("./pages/erp-modules/corrosion-tracking-riyadh"));
const ErpMC_corrosion_tracking_jubail = lazy(() => import("./pages/erp-modules/corrosion-tracking-jubail"));
const ErpMC_corrosion_tracking_yanbu = lazy(() => import("./pages/erp-modules/corrosion-tracking-yanbu"));
const ErpMC_corrosion_tracking_kuwait = lazy(() => import("./pages/erp-modules/corrosion-tracking-kuwait"));
const ErpMC_corrosion_tracking_muscat = lazy(() => import("./pages/erp-modules/corrosion-tracking-muscat"));
const ErpMC_corrosion_tracking_sharjah = lazy(() => import("./pages/erp-modules/corrosion-tracking-sharjah"));
const ErpMC_corrosion_tracking_port_harcourt = lazy(() => import("./pages/erp-modules/corrosion-tracking-port-harcourt"));
const ErpMC_corrosion_tracking_edmonton = lazy(() => import("./pages/erp-modules/corrosion-tracking-edmonton"));
const ErpMC_corrosion_tracking_toronto = lazy(() => import("./pages/erp-modules/corrosion-tracking-toronto"));
const ErpMC_corrosion_tracking_vancouver = lazy(() => import("./pages/erp-modules/corrosion-tracking-vancouver"));
const ErpMC_corrosion_tracking_sao_paulo = lazy(() => import("./pages/erp-modules/corrosion-tracking-sao-paulo"));
const ErpMC_corrosion_tracking_rio_de_janeiro = lazy(() => import("./pages/erp-modules/corrosion-tracking-rio-de-janeiro"));
const ErpMC_corrosion_tracking_mexico_city = lazy(() => import("./pages/erp-modules/corrosion-tracking-mexico-city"));
const ErpMC_corrosion_tracking_bangkok = lazy(() => import("./pages/erp-modules/corrosion-tracking-bangkok"));
const ErpMC_corrosion_tracking_ho_chi_minh = lazy(() => import("./pages/erp-modules/corrosion-tracking-ho-chi-minh"));
const ErpTriple_calibration_management_calibration_laboratories_singapore = lazy(() => import("./pages/erp/calibration-management-calibration-laboratories-singapore"));
const ErpTriple_calibration_management_calibration_laboratories_dubai = lazy(() => import("./pages/erp/calibration-management-calibration-laboratories-dubai"));
const ErpTriple_calibration_management_calibration_laboratories_mumbai = lazy(() => import("./pages/erp/calibration-management-calibration-laboratories-mumbai"));
const ErpTriple_calibration_management_calibration_laboratories_london = lazy(() => import("./pages/erp/calibration-management-calibration-laboratories-london"));
const ErpTriple_calibration_management_calibration_laboratories_houston = lazy(() => import("./pages/erp/calibration-management-calibration-laboratories-houston"));
const ErpTriple_certification_tracking_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/certification-tracking-ndt-inspection-companies-houston"));
const ErpTriple_certification_tracking_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/certification-tracking-ndt-inspection-companies-dubai"));
const ErpTriple_certification_tracking_ndt_inspection_companies_saudi_arabia = lazy(() => import("./pages/erp/certification-tracking-ndt-inspection-companies-saudi-arabia"));
const ErpTriple_certification_tracking_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/certification-tracking-ndt-inspection-companies-mumbai"));
const ErpTriple_certification_tracking_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/certification-tracking-ndt-inspection-companies-singapore"));
const ErpTriple_certification_tracking_ndt_inspection_companies_hyderabad = lazy(() => import("./pages/erp/certification-tracking-ndt-inspection-companies-hyderabad"));
const ErpTriple_asset_management_pipeline_integrity_services_houston = lazy(() => import("./pages/erp/asset-management-pipeline-integrity-services-houston"));
const ErpTriple_asset_management_pipeline_integrity_services_calgary = lazy(() => import("./pages/erp/asset-management-pipeline-integrity-services-calgary"));
const ErpTriple_asset_management_pipeline_integrity_services_edmonton = lazy(() => import("./pages/erp/asset-management-pipeline-integrity-services-edmonton"));
const ErpTriple_asset_management_pipeline_integrity_services_saudi_arabia = lazy(() => import("./pages/erp/asset-management-pipeline-integrity-services-saudi-arabia"));
const ErpTriple_asset_management_pipeline_integrity_services_lagos = lazy(() => import("./pages/erp/asset-management-pipeline-integrity-services-lagos"));
const ErpTriple_audit_management_aerospace_quality_control_houston = lazy(() => import("./pages/erp/audit-management-aerospace-quality-control-houston"));
const ErpTriple_audit_management_aerospace_quality_control_london = lazy(() => import("./pages/erp/audit-management-aerospace-quality-control-london"));
const ErpTriple_audit_management_aerospace_quality_control_hyderabad = lazy(() => import("./pages/erp/audit-management-aerospace-quality-control-hyderabad"));
const ErpTriple_audit_management_aerospace_quality_control_perth = lazy(() => import("./pages/erp/audit-management-aerospace-quality-control-perth"));
const ErpTriple_audit_management_aerospace_quality_control_singapore = lazy(() => import("./pages/erp/audit-management-aerospace-quality-control-singapore"));
const ErpTriple_work_order_management_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/work-order-management-ndt-inspection-companies-houston"));
const ErpTriple_work_order_management_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/work-order-management-ndt-inspection-companies-dubai"));
const ErpTriple_work_order_management_ndt_inspection_companies_saudi_arabia = lazy(() => import("./pages/erp/work-order-management-ndt-inspection-companies-saudi-arabia"));
const ErpTriple_work_order_management_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/work-order-management-ndt-inspection-companies-singapore"));
const ErpTriple_work_order_management_ndt_inspection_companies_jubail = lazy(() => import("./pages/erp/work-order-management-ndt-inspection-companies-jubail"));
const ErpTriple_work_order_management_ndt_inspection_companies_yanbu = lazy(() => import("./pages/erp/work-order-management-ndt-inspection-companies-yanbu"));
const ErpTriple_inspection_scheduling_pipeline_integrity_services_houston = lazy(() => import("./pages/erp/inspection-scheduling-pipeline-integrity-services-houston"));
const ErpTriple_inspection_scheduling_pipeline_integrity_services_calgary = lazy(() => import("./pages/erp/inspection-scheduling-pipeline-integrity-services-calgary"));
const ErpTriple_inspection_scheduling_pipeline_integrity_services_edmonton = lazy(() => import("./pages/erp/inspection-scheduling-pipeline-integrity-services-edmonton"));
const ErpTriple_inspection_scheduling_pipeline_integrity_services_lagos = lazy(() => import("./pages/erp/inspection-scheduling-pipeline-integrity-services-lagos"));
const ErpTriple_inspection_scheduling_pipeline_integrity_services_port_harcourt = lazy(() => import("./pages/erp/inspection-scheduling-pipeline-integrity-services-port-harcourt"));
const ErpTriple_corrosion_tracking_oilfield_services_houston = lazy(() => import("./pages/erp/corrosion-tracking-oilfield-services-houston"));
const ErpTriple_corrosion_tracking_oilfield_services_calgary = lazy(() => import("./pages/erp/corrosion-tracking-oilfield-services-calgary"));
const ErpTriple_corrosion_tracking_oilfield_services_saudi_arabia = lazy(() => import("./pages/erp/corrosion-tracking-oilfield-services-saudi-arabia"));
const ErpTriple_corrosion_tracking_oilfield_services_kuwait = lazy(() => import("./pages/erp/corrosion-tracking-oilfield-services-kuwait"));
const ErpTriple_corrosion_tracking_oilfield_services_jubail = lazy(() => import("./pages/erp/corrosion-tracking-oilfield-services-jubail"));
const ErpTriple_quality_management_welding_fabrication_shops_houston = lazy(() => import("./pages/erp/quality-management-welding-fabrication-shops-houston"));
const ErpTriple_quality_management_welding_fabrication_shops_mumbai = lazy(() => import("./pages/erp/quality-management-welding-fabrication-shops-mumbai"));
const ErpTriple_quality_management_welding_fabrication_shops_singapore = lazy(() => import("./pages/erp/quality-management-welding-fabrication-shops-singapore"));
const ErpTriple_quality_management_welding_fabrication_shops_calgary = lazy(() => import("./pages/erp/quality-management-welding-fabrication-shops-calgary"));
const ErpTriple_quality_management_welding_fabrication_shops_jubail = lazy(() => import("./pages/erp/quality-management-welding-fabrication-shops-jubail"));
const ErpTriple_project_management_pipeline_integrity_services_houston = lazy(() => import("./pages/erp/project-management-pipeline-integrity-services-houston"));
const ErpTriple_project_management_pipeline_integrity_services_calgary = lazy(() => import("./pages/erp/project-management-pipeline-integrity-services-calgary"));
const ErpTriple_project_management_pipeline_integrity_services_lagos = lazy(() => import("./pages/erp/project-management-pipeline-integrity-services-lagos"));
const ErpTriple_project_management_pipeline_integrity_services_port_harcourt = lazy(() => import("./pages/erp/project-management-pipeline-integrity-services-port-harcourt"));
const ErpTriple_project_management_pipeline_integrity_services_edmonton = lazy(() => import("./pages/erp/project-management-pipeline-integrity-services-edmonton"));
const ErpTriple_document_control_calibration_laboratories_singapore = lazy(() => import("./pages/erp/document-control-calibration-laboratories-singapore"));
const ErpTriple_document_control_calibration_laboratories_mumbai = lazy(() => import("./pages/erp/document-control-calibration-laboratories-mumbai"));
const ErpTriple_document_control_calibration_laboratories_london = lazy(() => import("./pages/erp/document-control-calibration-laboratories-london"));
const ErpTriple_document_control_calibration_laboratories_dubai = lazy(() => import("./pages/erp/document-control-calibration-laboratories-dubai"));
const ErpTriple_document_control_calibration_laboratories_houston = lazy(() => import("./pages/erp/document-control-calibration-laboratories-houston"));
const PressSaep1142Acs01PtsTemplates = lazy(() => import("./pages/press/saep-1142-acs-01-pts-templates"));
const PressIso17025CalibrationLaboratoryErp = lazy(() => import("./pages/press/iso-17025-calibration-laboratory-erp"));
const PressFreeTemplates2026Launch = lazy(() => import("./pages/press/free-templates-2026-launch"));
const PressHub = lazy(() => import("./pages/PressHub"));
const PressLaunch2026 = lazy(() => import("./pages/press/atlantis-ndt-erp-launch-2026"));
const ErpCompareHub = lazy(() => import("./pages/ErpCompareHub"));
const VsSapPm = lazy(() => import("./pages/compare/vs-sap-pm"));
const VsMeridium = lazy(() => import("./pages/compare/vs-meridium"));
const VsAspentechMtell = lazy(() => import("./pages/compare/vs-aspentech-mtell"));
const VsGeVernovaApm = lazy(() => import("./pages/compare/vs-ge-vernova-apm"));
const VsBentleyAssetwise = lazy(() => import("./pages/compare/vs-bentley-assetwise"));
const VsNetsuite = lazy(() => import("./pages/compare/vs-netsuite"));
const VsQuickbooks = lazy(() => import("./pages/compare/vs-quickbooks"));
const VsProcore = lazy(() => import("./pages/compare/vs-procore"));
const VsEtqReliance = lazy(() => import("./pages/compare/vs-etq-reliance"));
const ErpMC_inventory_management_houston = lazy(() => import("./pages/erp-modules/inventory-management-houston"));
const ErpMC_inventory_management_dubai = lazy(() => import("./pages/erp-modules/inventory-management-dubai"));
const ErpMC_inventory_management_abu_dhabi = lazy(() => import("./pages/erp-modules/inventory-management-abu-dhabi"));
const ErpMC_inventory_management_saudi_arabia = lazy(() => import("./pages/erp-modules/inventory-management-saudi-arabia"));
const ErpMC_inventory_management_singapore = lazy(() => import("./pages/erp-modules/inventory-management-singapore"));
const ErpMC_inventory_management_mumbai = lazy(() => import("./pages/erp-modules/inventory-management-mumbai"));
const ErpMC_inventory_management_hyderabad = lazy(() => import("./pages/erp-modules/inventory-management-hyderabad"));
const ErpMC_inventory_management_london = lazy(() => import("./pages/erp-modules/inventory-management-london"));
const ErpMC_inventory_management_aberdeen = lazy(() => import("./pages/erp-modules/inventory-management-aberdeen"));
const ErpMC_inventory_management_calgary = lazy(() => import("./pages/erp-modules/inventory-management-calgary"));
const ErpMC_inventory_management_perth = lazy(() => import("./pages/erp-modules/inventory-management-perth"));
const ErpMC_inventory_management_doha = lazy(() => import("./pages/erp-modules/inventory-management-doha"));
const ErpMC_inventory_management_kuala_lumpur = lazy(() => import("./pages/erp-modules/inventory-management-kuala-lumpur"));
const ErpMC_inventory_management_jakarta = lazy(() => import("./pages/erp-modules/inventory-management-jakarta"));
const ErpMC_inventory_management_lagos = lazy(() => import("./pages/erp-modules/inventory-management-lagos"));
const ErpMC_audit_management_houston = lazy(() => import("./pages/erp-modules/audit-management-houston"));
const ErpMC_audit_management_dubai = lazy(() => import("./pages/erp-modules/audit-management-dubai"));
const ErpMC_audit_management_abu_dhabi = lazy(() => import("./pages/erp-modules/audit-management-abu-dhabi"));
const ErpMC_audit_management_saudi_arabia = lazy(() => import("./pages/erp-modules/audit-management-saudi-arabia"));
const ErpMC_audit_management_singapore = lazy(() => import("./pages/erp-modules/audit-management-singapore"));
const ErpMC_audit_management_mumbai = lazy(() => import("./pages/erp-modules/audit-management-mumbai"));
const ErpMC_audit_management_hyderabad = lazy(() => import("./pages/erp-modules/audit-management-hyderabad"));
const ErpMC_audit_management_london = lazy(() => import("./pages/erp-modules/audit-management-london"));
const ErpMC_audit_management_aberdeen = lazy(() => import("./pages/erp-modules/audit-management-aberdeen"));
const ErpMC_audit_management_calgary = lazy(() => import("./pages/erp-modules/audit-management-calgary"));
const ErpMC_audit_management_perth = lazy(() => import("./pages/erp-modules/audit-management-perth"));
const ErpMC_audit_management_doha = lazy(() => import("./pages/erp-modules/audit-management-doha"));
const ErpMC_audit_management_kuala_lumpur = lazy(() => import("./pages/erp-modules/audit-management-kuala-lumpur"));
const ErpMC_audit_management_jakarta = lazy(() => import("./pages/erp-modules/audit-management-jakarta"));
const ErpMC_audit_management_lagos = lazy(() => import("./pages/erp-modules/audit-management-lagos"));
const ErpMC_document_control_houston = lazy(() => import("./pages/erp-modules/document-control-houston"));
const ErpMC_document_control_dubai = lazy(() => import("./pages/erp-modules/document-control-dubai"));
const ErpMC_document_control_abu_dhabi = lazy(() => import("./pages/erp-modules/document-control-abu-dhabi"));
const ErpMC_document_control_saudi_arabia = lazy(() => import("./pages/erp-modules/document-control-saudi-arabia"));
const ErpMC_document_control_singapore = lazy(() => import("./pages/erp-modules/document-control-singapore"));
const ErpMC_document_control_mumbai = lazy(() => import("./pages/erp-modules/document-control-mumbai"));
const ErpMC_document_control_hyderabad = lazy(() => import("./pages/erp-modules/document-control-hyderabad"));
const ErpMC_document_control_london = lazy(() => import("./pages/erp-modules/document-control-london"));
const ErpMC_document_control_aberdeen = lazy(() => import("./pages/erp-modules/document-control-aberdeen"));
const ErpMC_document_control_calgary = lazy(() => import("./pages/erp-modules/document-control-calgary"));
const ErpMC_document_control_perth = lazy(() => import("./pages/erp-modules/document-control-perth"));
const ErpMC_document_control_doha = lazy(() => import("./pages/erp-modules/document-control-doha"));
const ErpMC_document_control_kuala_lumpur = lazy(() => import("./pages/erp-modules/document-control-kuala-lumpur"));
const ErpMC_document_control_jakarta = lazy(() => import("./pages/erp-modules/document-control-jakarta"));
const ErpMC_document_control_lagos = lazy(() => import("./pages/erp-modules/document-control-lagos"));
const ErpMC_asset_management_houston = lazy(() => import("./pages/erp-modules/asset-management-houston"));
const ErpMC_asset_management_dubai = lazy(() => import("./pages/erp-modules/asset-management-dubai"));
const ErpMC_asset_management_abu_dhabi = lazy(() => import("./pages/erp-modules/asset-management-abu-dhabi"));
const ErpMC_asset_management_saudi_arabia = lazy(() => import("./pages/erp-modules/asset-management-saudi-arabia"));
const ErpMC_asset_management_singapore = lazy(() => import("./pages/erp-modules/asset-management-singapore"));
const ErpMC_asset_management_mumbai = lazy(() => import("./pages/erp-modules/asset-management-mumbai"));
const ErpMC_asset_management_hyderabad = lazy(() => import("./pages/erp-modules/asset-management-hyderabad"));
const ErpMC_asset_management_london = lazy(() => import("./pages/erp-modules/asset-management-london"));
const ErpMC_asset_management_aberdeen = lazy(() => import("./pages/erp-modules/asset-management-aberdeen"));
const ErpMC_asset_management_calgary = lazy(() => import("./pages/erp-modules/asset-management-calgary"));
const ErpMC_asset_management_perth = lazy(() => import("./pages/erp-modules/asset-management-perth"));
const ErpMC_asset_management_doha = lazy(() => import("./pages/erp-modules/asset-management-doha"));
const ErpMC_asset_management_kuala_lumpur = lazy(() => import("./pages/erp-modules/asset-management-kuala-lumpur"));
const ErpMC_asset_management_jakarta = lazy(() => import("./pages/erp-modules/asset-management-jakarta"));
const ErpMC_asset_management_lagos = lazy(() => import("./pages/erp-modules/asset-management-lagos"));
const ErpMC_quality_management_houston = lazy(() => import("./pages/erp-modules/quality-management-houston"));
const ErpMC_quality_management_dubai = lazy(() => import("./pages/erp-modules/quality-management-dubai"));
const ErpMC_quality_management_abu_dhabi = lazy(() => import("./pages/erp-modules/quality-management-abu-dhabi"));
const ErpMC_quality_management_saudi_arabia = lazy(() => import("./pages/erp-modules/quality-management-saudi-arabia"));
const ErpMC_quality_management_singapore = lazy(() => import("./pages/erp-modules/quality-management-singapore"));
const ErpMC_quality_management_mumbai = lazy(() => import("./pages/erp-modules/quality-management-mumbai"));
const ErpMC_quality_management_hyderabad = lazy(() => import("./pages/erp-modules/quality-management-hyderabad"));
const ErpMC_quality_management_london = lazy(() => import("./pages/erp-modules/quality-management-london"));
const ErpMC_quality_management_aberdeen = lazy(() => import("./pages/erp-modules/quality-management-aberdeen"));
const ErpMC_quality_management_calgary = lazy(() => import("./pages/erp-modules/quality-management-calgary"));
const ErpMC_quality_management_perth = lazy(() => import("./pages/erp-modules/quality-management-perth"));
const ErpMC_quality_management_doha = lazy(() => import("./pages/erp-modules/quality-management-doha"));
const ErpMC_quality_management_kuala_lumpur = lazy(() => import("./pages/erp-modules/quality-management-kuala-lumpur"));
const ErpMC_quality_management_jakarta = lazy(() => import("./pages/erp-modules/quality-management-jakarta"));
const ErpMC_quality_management_lagos = lazy(() => import("./pages/erp-modules/quality-management-lagos"));
const ErpMC_project_management_houston = lazy(() => import("./pages/erp-modules/project-management-houston"));
const ErpMC_project_management_dubai = lazy(() => import("./pages/erp-modules/project-management-dubai"));
const ErpMC_project_management_abu_dhabi = lazy(() => import("./pages/erp-modules/project-management-abu-dhabi"));
const ErpMC_project_management_saudi_arabia = lazy(() => import("./pages/erp-modules/project-management-saudi-arabia"));
const ErpMC_project_management_singapore = lazy(() => import("./pages/erp-modules/project-management-singapore"));
const ErpMC_project_management_mumbai = lazy(() => import("./pages/erp-modules/project-management-mumbai"));
const ErpMC_project_management_hyderabad = lazy(() => import("./pages/erp-modules/project-management-hyderabad"));
const ErpMC_project_management_london = lazy(() => import("./pages/erp-modules/project-management-london"));
const ErpMC_project_management_aberdeen = lazy(() => import("./pages/erp-modules/project-management-aberdeen"));
const ErpMC_project_management_calgary = lazy(() => import("./pages/erp-modules/project-management-calgary"));
const ErpMC_project_management_perth = lazy(() => import("./pages/erp-modules/project-management-perth"));
const ErpMC_project_management_doha = lazy(() => import("./pages/erp-modules/project-management-doha"));
const ErpMC_project_management_kuala_lumpur = lazy(() => import("./pages/erp-modules/project-management-kuala-lumpur"));
const ErpMC_project_management_jakarta = lazy(() => import("./pages/erp-modules/project-management-jakarta"));
const ErpMC_project_management_lagos = lazy(() => import("./pages/erp-modules/project-management-lagos"));
const ErpMC_certification_tracking_houston = lazy(() => import("./pages/erp-modules/certification-tracking-houston"));
const ErpMC_certification_tracking_dubai = lazy(() => import("./pages/erp-modules/certification-tracking-dubai"));
const ErpMC_certification_tracking_abu_dhabi = lazy(() => import("./pages/erp-modules/certification-tracking-abu-dhabi"));
const ErpMC_certification_tracking_saudi_arabia = lazy(() => import("./pages/erp-modules/certification-tracking-saudi-arabia"));
const ErpMC_certification_tracking_singapore = lazy(() => import("./pages/erp-modules/certification-tracking-singapore"));
const ErpMC_certification_tracking_mumbai = lazy(() => import("./pages/erp-modules/certification-tracking-mumbai"));
const ErpMC_certification_tracking_hyderabad = lazy(() => import("./pages/erp-modules/certification-tracking-hyderabad"));
const ErpMC_certification_tracking_london = lazy(() => import("./pages/erp-modules/certification-tracking-london"));
const ErpMC_certification_tracking_aberdeen = lazy(() => import("./pages/erp-modules/certification-tracking-aberdeen"));
const ErpMC_certification_tracking_calgary = lazy(() => import("./pages/erp-modules/certification-tracking-calgary"));
const ErpMC_certification_tracking_perth = lazy(() => import("./pages/erp-modules/certification-tracking-perth"));
const ErpMC_certification_tracking_doha = lazy(() => import("./pages/erp-modules/certification-tracking-doha"));
const ErpMC_certification_tracking_kuala_lumpur = lazy(() => import("./pages/erp-modules/certification-tracking-kuala-lumpur"));
const ErpMC_certification_tracking_jakarta = lazy(() => import("./pages/erp-modules/certification-tracking-jakarta"));
const ErpMC_certification_tracking_lagos = lazy(() => import("./pages/erp-modules/certification-tracking-lagos"));
const ErpMC_work_order_management_houston = lazy(() => import("./pages/erp-modules/work-order-management-houston"));
const ErpMC_work_order_management_dubai = lazy(() => import("./pages/erp-modules/work-order-management-dubai"));
const ErpMC_work_order_management_abu_dhabi = lazy(() => import("./pages/erp-modules/work-order-management-abu-dhabi"));
const ErpMC_work_order_management_saudi_arabia = lazy(() => import("./pages/erp-modules/work-order-management-saudi-arabia"));
const ErpMC_work_order_management_singapore = lazy(() => import("./pages/erp-modules/work-order-management-singapore"));
const ErpMC_work_order_management_mumbai = lazy(() => import("./pages/erp-modules/work-order-management-mumbai"));
const ErpMC_work_order_management_hyderabad = lazy(() => import("./pages/erp-modules/work-order-management-hyderabad"));
const ErpMC_work_order_management_london = lazy(() => import("./pages/erp-modules/work-order-management-london"));
const ErpMC_work_order_management_aberdeen = lazy(() => import("./pages/erp-modules/work-order-management-aberdeen"));
const ErpMC_work_order_management_calgary = lazy(() => import("./pages/erp-modules/work-order-management-calgary"));
const ErpMC_work_order_management_perth = lazy(() => import("./pages/erp-modules/work-order-management-perth"));
const ErpMC_work_order_management_doha = lazy(() => import("./pages/erp-modules/work-order-management-doha"));
const ErpMC_work_order_management_kuala_lumpur = lazy(() => import("./pages/erp-modules/work-order-management-kuala-lumpur"));
const ErpMC_work_order_management_jakarta = lazy(() => import("./pages/erp-modules/work-order-management-jakarta"));
const ErpMC_work_order_management_lagos = lazy(() => import("./pages/erp-modules/work-order-management-lagos"));
const ErpMC_inspection_scheduling_houston = lazy(() => import("./pages/erp-modules/inspection-scheduling-houston"));
const ErpMC_inspection_scheduling_dubai = lazy(() => import("./pages/erp-modules/inspection-scheduling-dubai"));
const ErpMC_inspection_scheduling_abu_dhabi = lazy(() => import("./pages/erp-modules/inspection-scheduling-abu-dhabi"));
const ErpMC_inspection_scheduling_saudi_arabia = lazy(() => import("./pages/erp-modules/inspection-scheduling-saudi-arabia"));
const ErpMC_inspection_scheduling_singapore = lazy(() => import("./pages/erp-modules/inspection-scheduling-singapore"));
const ErpMC_inspection_scheduling_mumbai = lazy(() => import("./pages/erp-modules/inspection-scheduling-mumbai"));
const ErpMC_inspection_scheduling_hyderabad = lazy(() => import("./pages/erp-modules/inspection-scheduling-hyderabad"));
const ErpMC_inspection_scheduling_london = lazy(() => import("./pages/erp-modules/inspection-scheduling-london"));
const ErpMC_inspection_scheduling_aberdeen = lazy(() => import("./pages/erp-modules/inspection-scheduling-aberdeen"));
const ErpMC_inspection_scheduling_calgary = lazy(() => import("./pages/erp-modules/inspection-scheduling-calgary"));
const ErpMC_inspection_scheduling_perth = lazy(() => import("./pages/erp-modules/inspection-scheduling-perth"));
const ErpMC_inspection_scheduling_doha = lazy(() => import("./pages/erp-modules/inspection-scheduling-doha"));
const ErpMC_inspection_scheduling_kuala_lumpur = lazy(() => import("./pages/erp-modules/inspection-scheduling-kuala-lumpur"));
const ErpMC_inspection_scheduling_jakarta = lazy(() => import("./pages/erp-modules/inspection-scheduling-jakarta"));
const ErpMC_inspection_scheduling_lagos = lazy(() => import("./pages/erp-modules/inspection-scheduling-lagos"));
const ErpMC_calibration_management_houston = lazy(() => import("./pages/erp-modules/calibration-management-houston"));
const ErpMC_calibration_management_dubai = lazy(() => import("./pages/erp-modules/calibration-management-dubai"));
const ErpMC_calibration_management_abu_dhabi = lazy(() => import("./pages/erp-modules/calibration-management-abu-dhabi"));
const ErpMC_calibration_management_saudi_arabia = lazy(() => import("./pages/erp-modules/calibration-management-saudi-arabia"));
const ErpMC_calibration_management_singapore = lazy(() => import("./pages/erp-modules/calibration-management-singapore"));
const ErpMC_calibration_management_mumbai = lazy(() => import("./pages/erp-modules/calibration-management-mumbai"));
const ErpMC_calibration_management_hyderabad = lazy(() => import("./pages/erp-modules/calibration-management-hyderabad"));
const ErpMC_calibration_management_london = lazy(() => import("./pages/erp-modules/calibration-management-london"));
const ErpMC_calibration_management_aberdeen = lazy(() => import("./pages/erp-modules/calibration-management-aberdeen"));
const ErpMC_calibration_management_calgary = lazy(() => import("./pages/erp-modules/calibration-management-calgary"));
const ErpMC_calibration_management_perth = lazy(() => import("./pages/erp-modules/calibration-management-perth"));
const ErpMC_calibration_management_doha = lazy(() => import("./pages/erp-modules/calibration-management-doha"));
const ErpMC_calibration_management_kuala_lumpur = lazy(() => import("./pages/erp-modules/calibration-management-kuala-lumpur"));
const ErpMC_calibration_management_jakarta = lazy(() => import("./pages/erp-modules/calibration-management-jakarta"));
const ErpMC_calibration_management_lagos = lazy(() => import("./pages/erp-modules/calibration-management-lagos"));
const ErpMC_corrosion_tracking_houston = lazy(() => import("./pages/erp-modules/corrosion-tracking-houston"));
const ErpMC_corrosion_tracking_dubai = lazy(() => import("./pages/erp-modules/corrosion-tracking-dubai"));
const ErpMC_corrosion_tracking_abu_dhabi = lazy(() => import("./pages/erp-modules/corrosion-tracking-abu-dhabi"));
const ErpMC_corrosion_tracking_saudi_arabia = lazy(() => import("./pages/erp-modules/corrosion-tracking-saudi-arabia"));
const ErpMC_corrosion_tracking_singapore = lazy(() => import("./pages/erp-modules/corrosion-tracking-singapore"));
const ErpMC_corrosion_tracking_mumbai = lazy(() => import("./pages/erp-modules/corrosion-tracking-mumbai"));
const ErpMC_corrosion_tracking_hyderabad = lazy(() => import("./pages/erp-modules/corrosion-tracking-hyderabad"));
const ErpMC_corrosion_tracking_london = lazy(() => import("./pages/erp-modules/corrosion-tracking-london"));
const ErpMC_corrosion_tracking_aberdeen = lazy(() => import("./pages/erp-modules/corrosion-tracking-aberdeen"));
const ErpMC_corrosion_tracking_calgary = lazy(() => import("./pages/erp-modules/corrosion-tracking-calgary"));
const ErpMC_corrosion_tracking_perth = lazy(() => import("./pages/erp-modules/corrosion-tracking-perth"));
const ErpMC_corrosion_tracking_doha = lazy(() => import("./pages/erp-modules/corrosion-tracking-doha"));
const ErpMC_corrosion_tracking_kuala_lumpur = lazy(() => import("./pages/erp-modules/corrosion-tracking-kuala-lumpur"));
const ErpMC_corrosion_tracking_jakarta = lazy(() => import("./pages/erp-modules/corrosion-tracking-jakarta"));
const ErpMC_corrosion_tracking_lagos = lazy(() => import("./pages/erp-modules/corrosion-tracking-lagos"));
const ErpIndCity_ndt_inspection_companies_houston = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-houston"));
const ErpIndCity_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-dubai"));
const ErpIndCity_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-abu-dhabi"));
const ErpIndCity_ndt_inspection_companies_saudi_arabia = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-saudi-arabia"));
const ErpIndCity_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-singapore"));
const ErpIndCity_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-mumbai"));
const ErpIndCity_ndt_inspection_companies_hyderabad = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-hyderabad"));
const ErpIndCity_ndt_inspection_companies_london = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-london"));
const ErpIndCity_ndt_inspection_companies_aberdeen = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-aberdeen"));
const ErpIndCity_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-calgary"));
const ErpIndCity_ndt_inspection_companies_perth = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-perth"));
const ErpIndCity_ndt_inspection_companies_doha = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-doha"));
const ErpIndCity_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-kuala-lumpur"));
const ErpIndCity_ndt_inspection_companies_jakarta = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-jakarta"));
const ErpIndCity_ndt_inspection_companies_lagos = lazy(() => import("./pages/erp-industries/ndt-inspection-companies-lagos"));
const ErpIndCity_calibration_laboratories_houston = lazy(() => import("./pages/erp-industries/calibration-laboratories-houston"));
const ErpIndCity_calibration_laboratories_dubai = lazy(() => import("./pages/erp-industries/calibration-laboratories-dubai"));
const ErpIndCity_calibration_laboratories_abu_dhabi = lazy(() => import("./pages/erp-industries/calibration-laboratories-abu-dhabi"));
const ErpIndCity_calibration_laboratories_saudi_arabia = lazy(() => import("./pages/erp-industries/calibration-laboratories-saudi-arabia"));
const ErpIndCity_calibration_laboratories_singapore = lazy(() => import("./pages/erp-industries/calibration-laboratories-singapore"));
const ErpIndCity_calibration_laboratories_mumbai = lazy(() => import("./pages/erp-industries/calibration-laboratories-mumbai"));
const ErpIndCity_calibration_laboratories_hyderabad = lazy(() => import("./pages/erp-industries/calibration-laboratories-hyderabad"));
const ErpIndCity_calibration_laboratories_london = lazy(() => import("./pages/erp-industries/calibration-laboratories-london"));
const ErpIndCity_calibration_laboratories_aberdeen = lazy(() => import("./pages/erp-industries/calibration-laboratories-aberdeen"));
const ErpIndCity_calibration_laboratories_calgary = lazy(() => import("./pages/erp-industries/calibration-laboratories-calgary"));
const ErpIndCity_calibration_laboratories_perth = lazy(() => import("./pages/erp-industries/calibration-laboratories-perth"));
const ErpIndCity_calibration_laboratories_doha = lazy(() => import("./pages/erp-industries/calibration-laboratories-doha"));
const ErpIndCity_calibration_laboratories_kuala_lumpur = lazy(() => import("./pages/erp-industries/calibration-laboratories-kuala-lumpur"));
const ErpIndCity_calibration_laboratories_jakarta = lazy(() => import("./pages/erp-industries/calibration-laboratories-jakarta"));
const ErpIndCity_calibration_laboratories_lagos = lazy(() => import("./pages/erp-industries/calibration-laboratories-lagos"));
const ErpIndCity_welding_fabrication_shops_houston = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-houston"));
const ErpIndCity_welding_fabrication_shops_dubai = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-dubai"));
const ErpIndCity_welding_fabrication_shops_abu_dhabi = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-abu-dhabi"));
const ErpIndCity_welding_fabrication_shops_saudi_arabia = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-saudi-arabia"));
const ErpIndCity_welding_fabrication_shops_singapore = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-singapore"));
const ErpIndCity_welding_fabrication_shops_mumbai = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-mumbai"));
const ErpIndCity_welding_fabrication_shops_hyderabad = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-hyderabad"));
const ErpIndCity_welding_fabrication_shops_london = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-london"));
const ErpIndCity_welding_fabrication_shops_aberdeen = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-aberdeen"));
const ErpIndCity_welding_fabrication_shops_calgary = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-calgary"));
const ErpIndCity_welding_fabrication_shops_perth = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-perth"));
const ErpIndCity_welding_fabrication_shops_doha = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-doha"));
const ErpIndCity_welding_fabrication_shops_kuala_lumpur = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-kuala-lumpur"));
const ErpIndCity_welding_fabrication_shops_jakarta = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-jakarta"));
const ErpIndCity_welding_fabrication_shops_lagos = lazy(() => import("./pages/erp-industries/welding-fabrication-shops-lagos"));
const ErpIndCity_marine_survey_companies_houston = lazy(() => import("./pages/erp-industries/marine-survey-companies-houston"));
const ErpIndCity_marine_survey_companies_dubai = lazy(() => import("./pages/erp-industries/marine-survey-companies-dubai"));
const ErpIndCity_marine_survey_companies_abu_dhabi = lazy(() => import("./pages/erp-industries/marine-survey-companies-abu-dhabi"));
const ErpIndCity_marine_survey_companies_saudi_arabia = lazy(() => import("./pages/erp-industries/marine-survey-companies-saudi-arabia"));
const ErpIndCity_marine_survey_companies_singapore = lazy(() => import("./pages/erp-industries/marine-survey-companies-singapore"));
const ErpIndCity_marine_survey_companies_mumbai = lazy(() => import("./pages/erp-industries/marine-survey-companies-mumbai"));
const ErpIndCity_marine_survey_companies_hyderabad = lazy(() => import("./pages/erp-industries/marine-survey-companies-hyderabad"));
const ErpIndCity_marine_survey_companies_london = lazy(() => import("./pages/erp-industries/marine-survey-companies-london"));
const ErpIndCity_marine_survey_companies_aberdeen = lazy(() => import("./pages/erp-industries/marine-survey-companies-aberdeen"));
const ErpIndCity_marine_survey_companies_calgary = lazy(() => import("./pages/erp-industries/marine-survey-companies-calgary"));
const ErpIndCity_marine_survey_companies_perth = lazy(() => import("./pages/erp-industries/marine-survey-companies-perth"));
const ErpIndCity_marine_survey_companies_doha = lazy(() => import("./pages/erp-industries/marine-survey-companies-doha"));
const ErpIndCity_marine_survey_companies_kuala_lumpur = lazy(() => import("./pages/erp-industries/marine-survey-companies-kuala-lumpur"));
const ErpIndCity_marine_survey_companies_jakarta = lazy(() => import("./pages/erp-industries/marine-survey-companies-jakarta"));
const ErpIndCity_marine_survey_companies_lagos = lazy(() => import("./pages/erp-industries/marine-survey-companies-lagos"));
const ErpIndCity_pipeline_integrity_services_houston = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-houston"));
const ErpIndCity_pipeline_integrity_services_dubai = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-dubai"));
const ErpIndCity_pipeline_integrity_services_abu_dhabi = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-abu-dhabi"));
const ErpIndCity_pipeline_integrity_services_saudi_arabia = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-saudi-arabia"));
const ErpIndCity_pipeline_integrity_services_singapore = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-singapore"));
const ErpIndCity_pipeline_integrity_services_mumbai = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-mumbai"));
const ErpIndCity_pipeline_integrity_services_hyderabad = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-hyderabad"));
const ErpIndCity_pipeline_integrity_services_london = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-london"));
const ErpIndCity_pipeline_integrity_services_aberdeen = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-aberdeen"));
const ErpIndCity_pipeline_integrity_services_calgary = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-calgary"));
const ErpIndCity_pipeline_integrity_services_perth = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-perth"));
const ErpIndCity_pipeline_integrity_services_doha = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-doha"));
const ErpIndCity_pipeline_integrity_services_kuala_lumpur = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-kuala-lumpur"));
const ErpIndCity_pipeline_integrity_services_jakarta = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-jakarta"));
const ErpIndCity_pipeline_integrity_services_lagos = lazy(() => import("./pages/erp-industries/pipeline-integrity-services-lagos"));
const ErpIndCity_aerospace_quality_control_houston = lazy(() => import("./pages/erp-industries/aerospace-quality-control-houston"));
const ErpIndCity_aerospace_quality_control_dubai = lazy(() => import("./pages/erp-industries/aerospace-quality-control-dubai"));
const ErpIndCity_aerospace_quality_control_abu_dhabi = lazy(() => import("./pages/erp-industries/aerospace-quality-control-abu-dhabi"));
const ErpIndCity_aerospace_quality_control_saudi_arabia = lazy(() => import("./pages/erp-industries/aerospace-quality-control-saudi-arabia"));
const ErpIndCity_aerospace_quality_control_singapore = lazy(() => import("./pages/erp-industries/aerospace-quality-control-singapore"));
const ErpIndCity_aerospace_quality_control_mumbai = lazy(() => import("./pages/erp-industries/aerospace-quality-control-mumbai"));
const ErpIndCity_aerospace_quality_control_hyderabad = lazy(() => import("./pages/erp-industries/aerospace-quality-control-hyderabad"));
const ErpIndCity_aerospace_quality_control_london = lazy(() => import("./pages/erp-industries/aerospace-quality-control-london"));
const ErpIndCity_aerospace_quality_control_aberdeen = lazy(() => import("./pages/erp-industries/aerospace-quality-control-aberdeen"));
const ErpIndCity_aerospace_quality_control_calgary = lazy(() => import("./pages/erp-industries/aerospace-quality-control-calgary"));
const ErpIndCity_aerospace_quality_control_perth = lazy(() => import("./pages/erp-industries/aerospace-quality-control-perth"));
const ErpIndCity_aerospace_quality_control_doha = lazy(() => import("./pages/erp-industries/aerospace-quality-control-doha"));
const ErpIndCity_aerospace_quality_control_kuala_lumpur = lazy(() => import("./pages/erp-industries/aerospace-quality-control-kuala-lumpur"));
const ErpIndCity_aerospace_quality_control_jakarta = lazy(() => import("./pages/erp-industries/aerospace-quality-control-jakarta"));
const ErpIndCity_aerospace_quality_control_lagos = lazy(() => import("./pages/erp-industries/aerospace-quality-control-lagos"));
const ErpIndCity_metrology_laboratories_houston = lazy(() => import("./pages/erp-industries/metrology-laboratories-houston"));
const ErpIndCity_metrology_laboratories_dubai = lazy(() => import("./pages/erp-industries/metrology-laboratories-dubai"));
const ErpIndCity_metrology_laboratories_abu_dhabi = lazy(() => import("./pages/erp-industries/metrology-laboratories-abu-dhabi"));
const ErpIndCity_metrology_laboratories_saudi_arabia = lazy(() => import("./pages/erp-industries/metrology-laboratories-saudi-arabia"));
const ErpIndCity_metrology_laboratories_singapore = lazy(() => import("./pages/erp-industries/metrology-laboratories-singapore"));
const ErpIndCity_metrology_laboratories_mumbai = lazy(() => import("./pages/erp-industries/metrology-laboratories-mumbai"));
const ErpIndCity_metrology_laboratories_hyderabad = lazy(() => import("./pages/erp-industries/metrology-laboratories-hyderabad"));
const ErpIndCity_metrology_laboratories_london = lazy(() => import("./pages/erp-industries/metrology-laboratories-london"));
const ErpIndCity_metrology_laboratories_aberdeen = lazy(() => import("./pages/erp-industries/metrology-laboratories-aberdeen"));
const ErpIndCity_metrology_laboratories_calgary = lazy(() => import("./pages/erp-industries/metrology-laboratories-calgary"));
const ErpIndCity_metrology_laboratories_perth = lazy(() => import("./pages/erp-industries/metrology-laboratories-perth"));
const ErpIndCity_metrology_laboratories_doha = lazy(() => import("./pages/erp-industries/metrology-laboratories-doha"));
const ErpIndCity_metrology_laboratories_kuala_lumpur = lazy(() => import("./pages/erp-industries/metrology-laboratories-kuala-lumpur"));
const ErpIndCity_metrology_laboratories_jakarta = lazy(() => import("./pages/erp-industries/metrology-laboratories-jakarta"));
const ErpIndCity_metrology_laboratories_lagos = lazy(() => import("./pages/erp-industries/metrology-laboratories-lagos"));
const ErpIndCity_industrial_coatings_inspection_houston = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-houston"));
const ErpIndCity_industrial_coatings_inspection_dubai = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-dubai"));
const ErpIndCity_industrial_coatings_inspection_abu_dhabi = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-abu-dhabi"));
const ErpIndCity_industrial_coatings_inspection_saudi_arabia = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-saudi-arabia"));
const ErpIndCity_industrial_coatings_inspection_singapore = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-singapore"));
const ErpIndCity_industrial_coatings_inspection_mumbai = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-mumbai"));
const ErpIndCity_industrial_coatings_inspection_hyderabad = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-hyderabad"));
const ErpIndCity_industrial_coatings_inspection_london = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-london"));
const ErpIndCity_industrial_coatings_inspection_aberdeen = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-aberdeen"));
const ErpIndCity_industrial_coatings_inspection_calgary = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-calgary"));
const ErpIndCity_industrial_coatings_inspection_perth = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-perth"));
const ErpIndCity_industrial_coatings_inspection_doha = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-doha"));
const ErpIndCity_industrial_coatings_inspection_kuala_lumpur = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-kuala-lumpur"));
const ErpIndCity_industrial_coatings_inspection_jakarta = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-jakarta"));
const ErpIndCity_industrial_coatings_inspection_lagos = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection-lagos"));
const ErpIndCity_construction_quality_assurance_houston = lazy(() => import("./pages/erp-industries/construction-quality-assurance-houston"));
const ErpIndCity_construction_quality_assurance_dubai = lazy(() => import("./pages/erp-industries/construction-quality-assurance-dubai"));
const ErpIndCity_construction_quality_assurance_abu_dhabi = lazy(() => import("./pages/erp-industries/construction-quality-assurance-abu-dhabi"));
const ErpIndCity_construction_quality_assurance_saudi_arabia = lazy(() => import("./pages/erp-industries/construction-quality-assurance-saudi-arabia"));
const ErpIndCity_construction_quality_assurance_singapore = lazy(() => import("./pages/erp-industries/construction-quality-assurance-singapore"));
const ErpIndCity_construction_quality_assurance_mumbai = lazy(() => import("./pages/erp-industries/construction-quality-assurance-mumbai"));
const ErpIndCity_construction_quality_assurance_hyderabad = lazy(() => import("./pages/erp-industries/construction-quality-assurance-hyderabad"));
const ErpIndCity_construction_quality_assurance_london = lazy(() => import("./pages/erp-industries/construction-quality-assurance-london"));
const ErpIndCity_construction_quality_assurance_aberdeen = lazy(() => import("./pages/erp-industries/construction-quality-assurance-aberdeen"));
const ErpIndCity_construction_quality_assurance_calgary = lazy(() => import("./pages/erp-industries/construction-quality-assurance-calgary"));
const ErpIndCity_construction_quality_assurance_perth = lazy(() => import("./pages/erp-industries/construction-quality-assurance-perth"));
const ErpIndCity_construction_quality_assurance_doha = lazy(() => import("./pages/erp-industries/construction-quality-assurance-doha"));
const ErpIndCity_construction_quality_assurance_kuala_lumpur = lazy(() => import("./pages/erp-industries/construction-quality-assurance-kuala-lumpur"));
const ErpIndCity_construction_quality_assurance_jakarta = lazy(() => import("./pages/erp-industries/construction-quality-assurance-jakarta"));
const ErpIndCity_construction_quality_assurance_lagos = lazy(() => import("./pages/erp-industries/construction-quality-assurance-lagos"));
const ErpIndCity_geotechnical_engineering_houston = lazy(() => import("./pages/erp-industries/geotechnical-engineering-houston"));
const ErpIndCity_geotechnical_engineering_dubai = lazy(() => import("./pages/erp-industries/geotechnical-engineering-dubai"));
const ErpIndCity_geotechnical_engineering_abu_dhabi = lazy(() => import("./pages/erp-industries/geotechnical-engineering-abu-dhabi"));
const ErpIndCity_geotechnical_engineering_saudi_arabia = lazy(() => import("./pages/erp-industries/geotechnical-engineering-saudi-arabia"));
const ErpIndCity_geotechnical_engineering_singapore = lazy(() => import("./pages/erp-industries/geotechnical-engineering-singapore"));
const ErpIndCity_geotechnical_engineering_mumbai = lazy(() => import("./pages/erp-industries/geotechnical-engineering-mumbai"));
const ErpIndCity_geotechnical_engineering_hyderabad = lazy(() => import("./pages/erp-industries/geotechnical-engineering-hyderabad"));
const ErpIndCity_geotechnical_engineering_london = lazy(() => import("./pages/erp-industries/geotechnical-engineering-london"));
const ErpIndCity_geotechnical_engineering_aberdeen = lazy(() => import("./pages/erp-industries/geotechnical-engineering-aberdeen"));
const ErpIndCity_geotechnical_engineering_calgary = lazy(() => import("./pages/erp-industries/geotechnical-engineering-calgary"));
const ErpIndCity_geotechnical_engineering_perth = lazy(() => import("./pages/erp-industries/geotechnical-engineering-perth"));
const ErpIndCity_geotechnical_engineering_doha = lazy(() => import("./pages/erp-industries/geotechnical-engineering-doha"));
const ErpIndCity_geotechnical_engineering_kuala_lumpur = lazy(() => import("./pages/erp-industries/geotechnical-engineering-kuala-lumpur"));
const ErpIndCity_geotechnical_engineering_jakarta = lazy(() => import("./pages/erp-industries/geotechnical-engineering-jakarta"));
const ErpIndCity_geotechnical_engineering_lagos = lazy(() => import("./pages/erp-industries/geotechnical-engineering-lagos"));
const ErpIndCity_environmental_testing_labs_houston = lazy(() => import("./pages/erp-industries/environmental-testing-labs-houston"));
const ErpIndCity_environmental_testing_labs_dubai = lazy(() => import("./pages/erp-industries/environmental-testing-labs-dubai"));
const ErpIndCity_environmental_testing_labs_abu_dhabi = lazy(() => import("./pages/erp-industries/environmental-testing-labs-abu-dhabi"));
const ErpIndCity_environmental_testing_labs_saudi_arabia = lazy(() => import("./pages/erp-industries/environmental-testing-labs-saudi-arabia"));
const ErpIndCity_environmental_testing_labs_singapore = lazy(() => import("./pages/erp-industries/environmental-testing-labs-singapore"));
const ErpIndCity_environmental_testing_labs_mumbai = lazy(() => import("./pages/erp-industries/environmental-testing-labs-mumbai"));
const ErpIndCity_environmental_testing_labs_hyderabad = lazy(() => import("./pages/erp-industries/environmental-testing-labs-hyderabad"));
const ErpIndCity_environmental_testing_labs_london = lazy(() => import("./pages/erp-industries/environmental-testing-labs-london"));
const ErpIndCity_environmental_testing_labs_aberdeen = lazy(() => import("./pages/erp-industries/environmental-testing-labs-aberdeen"));
const ErpIndCity_environmental_testing_labs_calgary = lazy(() => import("./pages/erp-industries/environmental-testing-labs-calgary"));
const ErpIndCity_environmental_testing_labs_perth = lazy(() => import("./pages/erp-industries/environmental-testing-labs-perth"));
const ErpIndCity_environmental_testing_labs_doha = lazy(() => import("./pages/erp-industries/environmental-testing-labs-doha"));
const ErpIndCity_environmental_testing_labs_kuala_lumpur = lazy(() => import("./pages/erp-industries/environmental-testing-labs-kuala-lumpur"));
const ErpIndCity_environmental_testing_labs_jakarta = lazy(() => import("./pages/erp-industries/environmental-testing-labs-jakarta"));
const ErpIndCity_environmental_testing_labs_lagos = lazy(() => import("./pages/erp-industries/environmental-testing-labs-lagos"));
const ErpIndCity_oilfield_services_houston = lazy(() => import("./pages/erp-industries/oilfield-services-houston"));
const ErpIndCity_oilfield_services_dubai = lazy(() => import("./pages/erp-industries/oilfield-services-dubai"));
const ErpIndCity_oilfield_services_abu_dhabi = lazy(() => import("./pages/erp-industries/oilfield-services-abu-dhabi"));
const ErpIndCity_oilfield_services_saudi_arabia = lazy(() => import("./pages/erp-industries/oilfield-services-saudi-arabia"));
const ErpIndCity_oilfield_services_singapore = lazy(() => import("./pages/erp-industries/oilfield-services-singapore"));
const ErpIndCity_oilfield_services_mumbai = lazy(() => import("./pages/erp-industries/oilfield-services-mumbai"));
const ErpIndCity_oilfield_services_hyderabad = lazy(() => import("./pages/erp-industries/oilfield-services-hyderabad"));
const ErpIndCity_oilfield_services_london = lazy(() => import("./pages/erp-industries/oilfield-services-london"));
const ErpIndCity_oilfield_services_aberdeen = lazy(() => import("./pages/erp-industries/oilfield-services-aberdeen"));
const ErpIndCity_oilfield_services_calgary = lazy(() => import("./pages/erp-industries/oilfield-services-calgary"));
const ErpIndCity_oilfield_services_perth = lazy(() => import("./pages/erp-industries/oilfield-services-perth"));
const ErpIndCity_oilfield_services_doha = lazy(() => import("./pages/erp-industries/oilfield-services-doha"));
const ErpIndCity_oilfield_services_kuala_lumpur = lazy(() => import("./pages/erp-industries/oilfield-services-kuala-lumpur"));
const ErpIndCity_oilfield_services_jakarta = lazy(() => import("./pages/erp-industries/oilfield-services-jakarta"));
const ErpIndCity_oilfield_services_lagos = lazy(() => import("./pages/erp-industries/oilfield-services-lagos"));
const ErpCross_certification_tracking_for_ndt_inspection_companies = lazy(() => import("./pages/erp-modules/certification-tracking-for-ndt-inspection-companies"));
const ErpCross_work_order_management_for_ndt_inspection_companies = lazy(() => import("./pages/erp-modules/work-order-management-for-ndt-inspection-companies"));
const ErpCross_inspection_scheduling_for_ndt_inspection_companies = lazy(() => import("./pages/erp-modules/inspection-scheduling-for-ndt-inspection-companies"));
const ErpCross_asset_management_for_ndt_inspection_companies = lazy(() => import("./pages/erp-modules/asset-management-for-ndt-inspection-companies"));
const ErpCross_corrosion_tracking_for_ndt_inspection_companies = lazy(() => import("./pages/erp-modules/corrosion-tracking-for-ndt-inspection-companies"));
const ErpCross_quality_management_for_ndt_inspection_companies = lazy(() => import("./pages/erp-modules/quality-management-for-ndt-inspection-companies"));
const ErpCross_document_control_for_ndt_inspection_companies = lazy(() => import("./pages/erp-modules/document-control-for-ndt-inspection-companies"));
const ErpCross_inventory_management_for_ndt_inspection_companies = lazy(() => import("./pages/erp-modules/inventory-management-for-ndt-inspection-companies"));
const ErpCross_calibration_management_for_calibration_laboratories = lazy(() => import("./pages/erp-modules/calibration-management-for-calibration-laboratories"));
const ErpCross_work_order_management_for_calibration_laboratories = lazy(() => import("./pages/erp-modules/work-order-management-for-calibration-laboratories"));
const ErpCross_certification_tracking_for_calibration_laboratories = lazy(() => import("./pages/erp-modules/certification-tracking-for-calibration-laboratories"));
const ErpCross_audit_management_for_calibration_laboratories = lazy(() => import("./pages/erp-modules/audit-management-for-calibration-laboratories"));
const ErpCross_document_control_for_calibration_laboratories = lazy(() => import("./pages/erp-modules/document-control-for-calibration-laboratories"));
const ErpCross_quality_management_for_calibration_laboratories = lazy(() => import("./pages/erp-modules/quality-management-for-calibration-laboratories"));
const ErpCross_inventory_management_for_calibration_laboratories = lazy(() => import("./pages/erp-modules/inventory-management-for-calibration-laboratories"));
const ErpCross_asset_management_for_calibration_laboratories = lazy(() => import("./pages/erp-modules/asset-management-for-calibration-laboratories"));
const ErpCross_certification_tracking_for_welding_fabrication_shops = lazy(() => import("./pages/erp-modules/certification-tracking-for-welding-fabrication-shops"));
const ErpCross_work_order_management_for_welding_fabrication_shops = lazy(() => import("./pages/erp-modules/work-order-management-for-welding-fabrication-shops"));
const ErpCross_document_control_for_welding_fabrication_shops = lazy(() => import("./pages/erp-modules/document-control-for-welding-fabrication-shops"));
const ErpCross_quality_management_for_welding_fabrication_shops = lazy(() => import("./pages/erp-modules/quality-management-for-welding-fabrication-shops"));
const ErpCross_audit_management_for_welding_fabrication_shops = lazy(() => import("./pages/erp-modules/audit-management-for-welding-fabrication-shops"));
const ErpCross_asset_management_for_welding_fabrication_shops = lazy(() => import("./pages/erp-modules/asset-management-for-welding-fabrication-shops"));
const ErpCross_inventory_management_for_welding_fabrication_shops = lazy(() => import("./pages/erp-modules/inventory-management-for-welding-fabrication-shops"));
const ErpCross_project_management_for_welding_fabrication_shops = lazy(() => import("./pages/erp-modules/project-management-for-welding-fabrication-shops"));
const ErpCross_work_order_management_for_marine_survey_companies = lazy(() => import("./pages/erp-modules/work-order-management-for-marine-survey-companies"));
const ErpCross_certification_tracking_for_marine_survey_companies = lazy(() => import("./pages/erp-modules/certification-tracking-for-marine-survey-companies"));
const ErpCross_asset_management_for_marine_survey_companies = lazy(() => import("./pages/erp-modules/asset-management-for-marine-survey-companies"));
const ErpCross_project_management_for_marine_survey_companies = lazy(() => import("./pages/erp-modules/project-management-for-marine-survey-companies"));
const ErpCross_document_control_for_marine_survey_companies = lazy(() => import("./pages/erp-modules/document-control-for-marine-survey-companies"));
const ErpCross_quality_management_for_marine_survey_companies = lazy(() => import("./pages/erp-modules/quality-management-for-marine-survey-companies"));
const ErpCross_audit_management_for_marine_survey_companies = lazy(() => import("./pages/erp-modules/audit-management-for-marine-survey-companies"));
const ErpCross_inventory_management_for_marine_survey_companies = lazy(() => import("./pages/erp-modules/inventory-management-for-marine-survey-companies"));
const ErpCross_asset_management_for_pipeline_integrity_services = lazy(() => import("./pages/erp-modules/asset-management-for-pipeline-integrity-services"));
const ErpCross_corrosion_tracking_for_pipeline_integrity_services = lazy(() => import("./pages/erp-modules/corrosion-tracking-for-pipeline-integrity-services"));
const ErpCross_work_order_management_for_pipeline_integrity_services = lazy(() => import("./pages/erp-modules/work-order-management-for-pipeline-integrity-services"));
const ErpCross_inspection_scheduling_for_pipeline_integrity_services = lazy(() => import("./pages/erp-modules/inspection-scheduling-for-pipeline-integrity-services"));
const ErpCross_document_control_for_pipeline_integrity_services = lazy(() => import("./pages/erp-modules/document-control-for-pipeline-integrity-services"));
const ErpCross_quality_management_for_pipeline_integrity_services = lazy(() => import("./pages/erp-modules/quality-management-for-pipeline-integrity-services"));
const ErpCross_audit_management_for_pipeline_integrity_services = lazy(() => import("./pages/erp-modules/audit-management-for-pipeline-integrity-services"));
const ErpCross_project_management_for_pipeline_integrity_services = lazy(() => import("./pages/erp-modules/project-management-for-pipeline-integrity-services"));
const ErpCross_certification_tracking_for_aerospace_quality_control = lazy(() => import("./pages/erp-modules/certification-tracking-for-aerospace-quality-control"));
const ErpCross_document_control_for_aerospace_quality_control = lazy(() => import("./pages/erp-modules/document-control-for-aerospace-quality-control"));
const ErpCross_quality_management_for_aerospace_quality_control = lazy(() => import("./pages/erp-modules/quality-management-for-aerospace-quality-control"));
const ErpCross_work_order_management_for_aerospace_quality_control = lazy(() => import("./pages/erp-modules/work-order-management-for-aerospace-quality-control"));
const ErpCross_audit_management_for_aerospace_quality_control = lazy(() => import("./pages/erp-modules/audit-management-for-aerospace-quality-control"));
const ErpCross_asset_management_for_aerospace_quality_control = lazy(() => import("./pages/erp-modules/asset-management-for-aerospace-quality-control"));
const ErpCross_inventory_management_for_aerospace_quality_control = lazy(() => import("./pages/erp-modules/inventory-management-for-aerospace-quality-control"));
const ErpCross_calibration_management_for_aerospace_quality_control = lazy(() => import("./pages/erp-modules/calibration-management-for-aerospace-quality-control"));
const ErpCross_calibration_management_for_metrology_laboratories = lazy(() => import("./pages/erp-modules/calibration-management-for-metrology-laboratories"));
const ErpCross_work_order_management_for_metrology_laboratories = lazy(() => import("./pages/erp-modules/work-order-management-for-metrology-laboratories"));
const ErpCross_certification_tracking_for_metrology_laboratories = lazy(() => import("./pages/erp-modules/certification-tracking-for-metrology-laboratories"));
const ErpCross_document_control_for_metrology_laboratories = lazy(() => import("./pages/erp-modules/document-control-for-metrology-laboratories"));
const ErpCross_audit_management_for_metrology_laboratories = lazy(() => import("./pages/erp-modules/audit-management-for-metrology-laboratories"));
const ErpCross_quality_management_for_metrology_laboratories = lazy(() => import("./pages/erp-modules/quality-management-for-metrology-laboratories"));
const ErpCross_inventory_management_for_metrology_laboratories = lazy(() => import("./pages/erp-modules/inventory-management-for-metrology-laboratories"));
const ErpCross_asset_management_for_metrology_laboratories = lazy(() => import("./pages/erp-modules/asset-management-for-metrology-laboratories"));
const ErpCross_work_order_management_for_industrial_coatings_inspection = lazy(() => import("./pages/erp-modules/work-order-management-for-industrial-coatings-inspection"));
const ErpCross_certification_tracking_for_industrial_coatings_inspection = lazy(() => import("./pages/erp-modules/certification-tracking-for-industrial-coatings-inspection"));
const ErpCross_quality_management_for_industrial_coatings_inspection = lazy(() => import("./pages/erp-modules/quality-management-for-industrial-coatings-inspection"));
const ErpCross_document_control_for_industrial_coatings_inspection = lazy(() => import("./pages/erp-modules/document-control-for-industrial-coatings-inspection"));
const ErpCross_audit_management_for_industrial_coatings_inspection = lazy(() => import("./pages/erp-modules/audit-management-for-industrial-coatings-inspection"));
const ErpCross_asset_management_for_industrial_coatings_inspection = lazy(() => import("./pages/erp-modules/asset-management-for-industrial-coatings-inspection"));
const ErpCross_inventory_management_for_industrial_coatings_inspection = lazy(() => import("./pages/erp-modules/inventory-management-for-industrial-coatings-inspection"));
const ErpCross_project_management_for_industrial_coatings_inspection = lazy(() => import("./pages/erp-modules/project-management-for-industrial-coatings-inspection"));
const ErpCross_work_order_management_for_construction_quality_assurance = lazy(() => import("./pages/erp-modules/work-order-management-for-construction-quality-assurance"));
const ErpCross_project_management_for_construction_quality_assurance = lazy(() => import("./pages/erp-modules/project-management-for-construction-quality-assurance"));
const ErpCross_document_control_for_construction_quality_assurance = lazy(() => import("./pages/erp-modules/document-control-for-construction-quality-assurance"));
const ErpCross_quality_management_for_construction_quality_assurance = lazy(() => import("./pages/erp-modules/quality-management-for-construction-quality-assurance"));
const ErpCross_audit_management_for_construction_quality_assurance = lazy(() => import("./pages/erp-modules/audit-management-for-construction-quality-assurance"));
const ErpCross_asset_management_for_construction_quality_assurance = lazy(() => import("./pages/erp-modules/asset-management-for-construction-quality-assurance"));
const ErpCross_certification_tracking_for_construction_quality_assurance = lazy(() => import("./pages/erp-modules/certification-tracking-for-construction-quality-assurance"));
const ErpCross_inventory_management_for_construction_quality_assurance = lazy(() => import("./pages/erp-modules/inventory-management-for-construction-quality-assurance"));
const ErpCross_work_order_management_for_geotechnical_engineering = lazy(() => import("./pages/erp-modules/work-order-management-for-geotechnical-engineering"));
const ErpCross_project_management_for_geotechnical_engineering = lazy(() => import("./pages/erp-modules/project-management-for-geotechnical-engineering"));
const ErpCross_document_control_for_geotechnical_engineering = lazy(() => import("./pages/erp-modules/document-control-for-geotechnical-engineering"));
const ErpCross_quality_management_for_geotechnical_engineering = lazy(() => import("./pages/erp-modules/quality-management-for-geotechnical-engineering"));
const ErpCross_asset_management_for_geotechnical_engineering = lazy(() => import("./pages/erp-modules/asset-management-for-geotechnical-engineering"));
const ErpCross_certification_tracking_for_geotechnical_engineering = lazy(() => import("./pages/erp-modules/certification-tracking-for-geotechnical-engineering"));
const ErpCross_calibration_management_for_geotechnical_engineering = lazy(() => import("./pages/erp-modules/calibration-management-for-geotechnical-engineering"));
const ErpCross_inventory_management_for_geotechnical_engineering = lazy(() => import("./pages/erp-modules/inventory-management-for-geotechnical-engineering"));
const ErpCross_work_order_management_for_environmental_testing_labs = lazy(() => import("./pages/erp-modules/work-order-management-for-environmental-testing-labs"));
const ErpCross_document_control_for_environmental_testing_labs = lazy(() => import("./pages/erp-modules/document-control-for-environmental-testing-labs"));
const ErpCross_quality_management_for_environmental_testing_labs = lazy(() => import("./pages/erp-modules/quality-management-for-environmental-testing-labs"));
const ErpCross_audit_management_for_environmental_testing_labs = lazy(() => import("./pages/erp-modules/audit-management-for-environmental-testing-labs"));
const ErpCross_calibration_management_for_environmental_testing_labs = lazy(() => import("./pages/erp-modules/calibration-management-for-environmental-testing-labs"));
const ErpCross_certification_tracking_for_environmental_testing_labs = lazy(() => import("./pages/erp-modules/certification-tracking-for-environmental-testing-labs"));
const ErpCross_asset_management_for_environmental_testing_labs = lazy(() => import("./pages/erp-modules/asset-management-for-environmental-testing-labs"));
const ErpCross_inventory_management_for_environmental_testing_labs = lazy(() => import("./pages/erp-modules/inventory-management-for-environmental-testing-labs"));
const ErpCross_work_order_management_for_oilfield_services = lazy(() => import("./pages/erp-modules/work-order-management-for-oilfield-services"));
const ErpCross_certification_tracking_for_oilfield_services = lazy(() => import("./pages/erp-modules/certification-tracking-for-oilfield-services"));
const ErpCross_project_management_for_oilfield_services = lazy(() => import("./pages/erp-modules/project-management-for-oilfield-services"));
const ErpCross_asset_management_for_oilfield_services = lazy(() => import("./pages/erp-modules/asset-management-for-oilfield-services"));
const ErpCross_quality_management_for_oilfield_services = lazy(() => import("./pages/erp-modules/quality-management-for-oilfield-services"));
const ErpCross_document_control_for_oilfield_services = lazy(() => import("./pages/erp-modules/document-control-for-oilfield-services"));
const ErpCross_inventory_management_for_oilfield_services = lazy(() => import("./pages/erp-modules/inventory-management-for-oilfield-services"));
const ErpCross_calibration_management_for_oilfield_services = lazy(() => import("./pages/erp-modules/calibration-management-for-oilfield-services"));
const ErpMod_inventory_management = lazy(() => import("./pages/erp-modules/inventory-management"));
const ErpMod_certification_tracking = lazy(() => import("./pages/erp-modules/certification-tracking"));
const ErpMod_calibration_management = lazy(() => import("./pages/erp-modules/calibration-management"));
const ErpMod_work_order_management = lazy(() => import("./pages/erp-modules/work-order-management"));
const ErpMod_inspection_scheduling = lazy(() => import("./pages/erp-modules/inspection-scheduling"));
const ErpMod_audit_management = lazy(() => import("./pages/erp-modules/audit-management"));
const ErpMod_document_control = lazy(() => import("./pages/erp-modules/document-control"));
const ErpMod_asset_management = lazy(() => import("./pages/erp-modules/asset-management"));
const ErpMod_corrosion_tracking = lazy(() => import("./pages/erp-modules/corrosion-tracking"));
const ErpMod_quality_management = lazy(() => import("./pages/erp-modules/quality-management"));
const ErpMod_project_management = lazy(() => import("./pages/erp-modules/project-management"));
const ErpInd_ndt_inspection_companies = lazy(() => import("./pages/erp-industries/ndt-inspection-companies"));
const ErpInd_calibration_laboratories = lazy(() => import("./pages/erp-industries/calibration-laboratories"));
const ErpInd_welding_fabrication_shops = lazy(() => import("./pages/erp-industries/welding-fabrication-shops"));
const ErpInd_marine_survey_companies = lazy(() => import("./pages/erp-industries/marine-survey-companies"));
const ErpInd_pipeline_integrity_services = lazy(() => import("./pages/erp-industries/pipeline-integrity-services"));
const ErpInd_aerospace_quality_control = lazy(() => import("./pages/erp-industries/aerospace-quality-control"));
const ErpInd_metrology_laboratories = lazy(() => import("./pages/erp-industries/metrology-laboratories"));
const ErpInd_industrial_coatings_inspection = lazy(() => import("./pages/erp-industries/industrial-coatings-inspection"));
const ErpInd_construction_quality_assurance = lazy(() => import("./pages/erp-industries/construction-quality-assurance"));
const ErpInd_geotechnical_engineering = lazy(() => import("./pages/erp-industries/geotechnical-engineering"));
const ErpInd_environmental_testing_labs = lazy(() => import("./pages/erp-industries/environmental-testing-labs"));
const ErpInd_oilfield_services = lazy(() => import("./pages/erp-industries/oilfield-services"));
const NDTErp_accra = lazy(() => import("./pages/ndt-erp-accra"));
const NDTErp_ahmedabad = lazy(() => import("./pages/ndt-erp-ahmedabad"));
const NDTErp_algeria = lazy(() => import("./pages/ndt-erp-algeria"));
const NDTErp_angola = lazy(() => import("./pages/ndt-erp-angola"));
const NDTErp_argentina = lazy(() => import("./pages/ndt-erp-argentina"));
const NDTErp_atlanta = lazy(() => import("./pages/ndt-erp-atlanta"));
const NDTErp_austin = lazy(() => import("./pages/ndt-erp-austin"));
const NDTErp_australia = lazy(() => import("./pages/ndt-erp-australia"));
const NDTErp_bahrain = lazy(() => import("./pages/ndt-erp-bahrain"));
const NDTErp_bangalore = lazy(() => import("./pages/ndt-erp-bangalore"));
const NDTErp_bangkok = lazy(() => import("./pages/ndt-erp-bangkok"));
const NDTErp_baton_rouge = lazy(() => import("./pages/ndt-erp-baton-rouge"));
const NDTErp_beijing = lazy(() => import("./pages/ndt-erp-beijing"));
const NDTErp_belgium = lazy(() => import("./pages/ndt-erp-belgium"));
const NDTErp_bogota = lazy(() => import("./pages/ndt-erp-bogota"));
const NDTErp_brazil = lazy(() => import("./pages/ndt-erp-brazil"));
const NDTErp_brisbane = lazy(() => import("./pages/ndt-erp-brisbane"));
const NDTErp_buenos_aires = lazy(() => import("./pages/ndt-erp-buenos-aires"));
const NDTErp_cape_town = lazy(() => import("./pages/ndt-erp-cape-town"));
const NDTErp_casablanca = lazy(() => import("./pages/ndt-erp-casablanca"));
const NDTErp_chicago = lazy(() => import("./pages/ndt-erp-chicago"));
const NDTErp_colombia = lazy(() => import("./pages/ndt-erp-colombia"));
const NDTErp_colorado_springs = lazy(() => import("./pages/ndt-erp-colorado-springs"));
const NDTErp_corpus_christi = lazy(() => import("./pages/ndt-erp-corpus-christi"));
const NDTErp_dallas = lazy(() => import("./pages/ndt-erp-dallas"));
const NDTErp_dammam = lazy(() => import("./pages/ndt-erp-dammam"));
const NDTErp_delhi = lazy(() => import("./pages/ndt-erp-delhi"));
const NDTErp_detroit = lazy(() => import("./pages/ndt-erp-detroit"));
const NDTErp_egypt = lazy(() => import("./pages/ndt-erp-egypt"));
const NDTErp_fort_worth = lazy(() => import("./pages/ndt-erp-fort-worth"));
const NDTErp_france = lazy(() => import("./pages/ndt-erp-france"));
const NDTErp_germany = lazy(() => import("./pages/ndt-erp-germany"));
const NDTErp_ho_chi_minh = lazy(() => import("./pages/ndt-erp-ho-chi-minh"));
const NDTErp_hong_kong = lazy(() => import("./pages/ndt-erp-hong-kong"));
const NDTErp_huntsville = lazy(() => import("./pages/ndt-erp-huntsville"));
const NDTErp_india = lazy(() => import("./pages/ndt-erp-india"));
const NDTErp_indonesia = lazy(() => import("./pages/ndt-erp-indonesia"));
const NDTErp_italy = lazy(() => import("./pages/ndt-erp-italy"));
const NDTErp_jakarta = lazy(() => import("./pages/ndt-erp-jakarta"));
const NDTErp_jamnagar = lazy(() => import("./pages/ndt-erp-jamnagar"));
const NDTErp_japan = lazy(() => import("./pages/ndt-erp-japan"));
const NDTErp_johannesburg = lazy(() => import("./pages/ndt-erp-johannesburg"));
const NDTErp_kochi = lazy(() => import("./pages/ndt-erp-kochi"));
const NDTErp_kolkata = lazy(() => import("./pages/ndt-erp-kolkata"));
const NDTErp_lake_charles = lazy(() => import("./pages/ndt-erp-lake-charles"));
const NDTErp_lima = lazy(() => import("./pages/ndt-erp-lima"));
const NDTErp_los_angeles = lazy(() => import("./pages/ndt-erp-los-angeles"));
const NDTErp_malaysia = lazy(() => import("./pages/ndt-erp-malaysia"));
const NDTErp_manila = lazy(() => import("./pages/ndt-erp-manila"));
const NDTErp_mexico_city = lazy(() => import("./pages/ndt-erp-mexico-city"));
const NDTErp_nairobi = lazy(() => import("./pages/ndt-erp-nairobi"));
const NDTErp_netherlands = lazy(() => import("./pages/ndt-erp-netherlands"));
const NDTErp_new_york = lazy(() => import("./pages/ndt-erp-new-york"));
const NDTErp_new_zealand = lazy(() => import("./pages/ndt-erp-new-zealand"));
const NDTErp_nigeria = lazy(() => import("./pages/ndt-erp-nigeria"));
const NDTErp_norfolk = lazy(() => import("./pages/ndt-erp-norfolk"));
const NDTErp_norway = lazy(() => import("./pages/ndt-erp-norway"));
const NDTErp_oklahoma_city = lazy(() => import("./pages/ndt-erp-oklahoma-city"));
const NDTErp_oman = lazy(() => import("./pages/ndt-erp-oman"));
const NDTErp_online = lazy(() => import("./pages/ndt-erp-online"));
const NDTErp_orlando = lazy(() => import("./pages/ndt-erp-orlando"));
const NDTErp_philadelphia = lazy(() => import("./pages/ndt-erp-philadelphia"));
const NDTErp_philippines = lazy(() => import("./pages/ndt-erp-philippines"));
const NDTErp_phoenix = lazy(() => import("./pages/ndt-erp-phoenix"));
const NDTErp_pittsburgh = lazy(() => import("./pages/ndt-erp-pittsburgh"));
const NDTErp_qatar = lazy(() => import("./pages/ndt-erp-qatar"));
const NDTErp_raleigh = lazy(() => import("./pages/ndt-erp-raleigh"));
const NDTErp_rio_de_janeiro = lazy(() => import("./pages/ndt-erp-rio-de-janeiro"));
const NDTErp_sacramento = lazy(() => import("./pages/ndt-erp-sacramento"));
const NDTErp_san_antonio = lazy(() => import("./pages/ndt-erp-san-antonio"));
const NDTErp_san_francisco = lazy(() => import("./pages/ndt-erp-san-francisco"));
const NDTErp_santiago = lazy(() => import("./pages/ndt-erp-santiago"));
const NDTErp_sao_paulo = lazy(() => import("./pages/ndt-erp-sao-paulo"));
const NDTErp_savannah = lazy(() => import("./pages/ndt-erp-savannah"));
// === ERP/Training parity gap cities 2026-08-11 ===
const NDTErp_wichita = lazy(() => import("./pages/ndt-erp-wichita"));
const NDTErp_east_hartford = lazy(() => import("./pages/ndt-erp-east-hartford"));
const NDTErp_north_charleston = lazy(() => import("./pages/ndt-erp-north-charleston"));
const NDTErp_aiken = lazy(() => import("./pages/ndt-erp-aiken"));
const NDTErp_pascagoula = lazy(() => import("./pages/ndt-erp-pascagoula"));
const NDTErp_groton = lazy(() => import("./pages/ndt-erp-groton"));
const NDTErp_bath_maine = lazy(() => import("./pages/ndt-erp-bath-maine"));
const NDTErp_scotland = lazy(() => import("./pages/ndt-erp-scotland"));
const NDTErp_seattle = lazy(() => import("./pages/ndt-erp-seattle"));
const NDTErp_shanghai = lazy(() => import("./pages/ndt-erp-shanghai"));
const NDTErp_shenzhen = lazy(() => import("./pages/ndt-erp-shenzhen"));
const NDTErp_south_africa = lazy(() => import("./pages/ndt-erp-south-africa"));
const NDTErp_south_korea = lazy(() => import("./pages/ndt-erp-south-korea"));
const NDTErp_spain = lazy(() => import("./pages/ndt-erp-spain"));
const NDTErp_taipei = lazy(() => import("./pages/ndt-erp-taipei"));
const NDTErp_taiwan = lazy(() => import("./pages/ndt-erp-taiwan"));
const NDTErp_thailand = lazy(() => import("./pages/ndt-erp-thailand"));
const NDTErp_trinidad = lazy(() => import("./pages/ndt-erp-trinidad"));
const NDTErp_uk = lazy(() => import("./pages/ndt-erp-uk"));
const NDTErp_usa = lazy(() => import("./pages/ndt-erp-usa"));
const NDTErp_vietnam = lazy(() => import("./pages/ndt-erp-vietnam"));
const NDTErp_vizag = lazy(() => import("./pages/ndt-erp-vizag"));
// === ERP Expansion 2026-05-23 (sub-cities + countries + pillars + triple-cross) ===
const NDTErp_baytown = lazy(() => import("./pages/ndt-erp-baytown"));
const NDTErp_pasadena_texas = lazy(() => import("./pages/ndt-erp-pasadena-texas"));
const NDTErp_texas_city = lazy(() => import("./pages/ndt-erp-texas-city"));
const NDTErp_deer_park = lazy(() => import("./pages/ndt-erp-deer-park"));
const NDTErp_la_porte = lazy(() => import("./pages/ndt-erp-la-porte"));
const NDTErp_channelview = lazy(() => import("./pages/ndt-erp-channelview"));
const NDTErp_sugar_land = lazy(() => import("./pages/ndt-erp-sugar-land"));
const NDTErp_pearland = lazy(() => import("./pages/ndt-erp-pearland"));
const NDTErp_conroe = lazy(() => import("./pages/ndt-erp-conroe"));
const NDTErp_galveston = lazy(() => import("./pages/ndt-erp-galveston"));
const NDTErp_port_arthur = lazy(() => import("./pages/ndt-erp-port-arthur"));
const NDTErp_freeport_texas = lazy(() => import("./pages/ndt-erp-freeport-texas"));
const NDTErp_orange_texas = lazy(() => import("./pages/ndt-erp-orange-texas"));
const NDTErp_long_beach = lazy(() => import("./pages/ndt-erp-long-beach"));
const NDTErp_carson = lazy(() => import("./pages/ndt-erp-carson"));
const NDTErp_wilmington_california = lazy(() => import("./pages/ndt-erp-wilmington-california"));
const NDTErp_torrance = lazy(() => import("./pages/ndt-erp-torrance"));
const NDTErp_el_segundo = lazy(() => import("./pages/ndt-erp-el-segundo"));
const NDTErp_vernon = lazy(() => import("./pages/ndt-erp-vernon"));
const NDTErp_richmond_california = lazy(() => import("./pages/ndt-erp-richmond-california"));
const NDTErp_martinez = lazy(() => import("./pages/ndt-erp-martinez"));
const NDTErp_benicia = lazy(() => import("./pages/ndt-erp-benicia"));
const NDTErp_joliet = lazy(() => import("./pages/ndt-erp-joliet"));
const NDTErp_hammond = lazy(() => import("./pages/ndt-erp-hammond"));
const NDTErp_east_chicago = lazy(() => import("./pages/ndt-erp-east-chicago"));
const NDTErp_trainer = lazy(() => import("./pages/ndt-erp-trainer"));
const NDTErp_marcus_hook = lazy(() => import("./pages/ndt-erp-marcus-hook"));
const NDTErp_paulsboro = lazy(() => import("./pages/ndt-erp-paulsboro"));
const NDTErp_linden_nj = lazy(() => import("./pages/ndt-erp-linden-nj"));
const NDTErp_dearborn = lazy(() => import("./pages/ndt-erp-dearborn"));
const NDTErp_monaca = lazy(() => import("./pages/ndt-erp-monaca"));
const NDTErp_clairton = lazy(() => import("./pages/ndt-erp-clairton"));
const NDTErp_jebel_ali = lazy(() => import("./pages/ndt-erp-jebel-ali"));
const NDTErp_mussafah = lazy(() => import("./pages/ndt-erp-mussafah"));
const NDTErp_ruwais = lazy(() => import("./pages/ndt-erp-ruwais"));
const NDTErp_fujairah = lazy(() => import("./pages/ndt-erp-fujairah"));
const NDTErp_khobar = lazy(() => import("./pages/ndt-erp-khobar"));
const NDTErp_ras_tanura = lazy(() => import("./pages/ndt-erp-ras-tanura"));
const NDTErp_khurais = lazy(() => import("./pages/ndt-erp-khurais"));
const NDTErp_shaybah = lazy(() => import("./pages/ndt-erp-shaybah"));
const NDTErp_abqaiq = lazy(() => import("./pages/ndt-erp-abqaiq"));
const NDTErp_riyadh = lazy(() => import("./pages/ndt-erp-riyadh"));
const NDTErp_duqm = lazy(() => import("./pages/ndt-erp-duqm"));
const NDTErp_salalah = lazy(() => import("./pages/ndt-erp-salalah"));
const NDTErp_ras_laffan = lazy(() => import("./pages/ndt-erp-ras-laffan"));
const NDTErp_mesaieed = lazy(() => import("./pages/ndt-erp-mesaieed"));
const NDTErp_al_zour = lazy(() => import("./pages/ndt-erp-al-zour"));
const NDTErp_pune = lazy(() => import("./pages/ndt-erp-pune"));
const NDTErp_vadodara = lazy(() => import("./pages/ndt-erp-vadodara"));
const NDTErp_surat = lazy(() => import("./pages/ndt-erp-surat"));
const NDTErp_visakhapatnam = lazy(() => import("./pages/ndt-erp-visakhapatnam"));
const NDTErp_balikpapan = lazy(() => import("./pages/ndt-erp-balikpapan"));
const NDTErp_cilacap = lazy(() => import("./pages/ndt-erp-cilacap"));
const NDTErp_bontang = lazy(() => import("./pages/ndt-erp-bontang"));
const NDTErp_pengerang = lazy(() => import("./pages/ndt-erp-pengerang"));
const NDTErp_bintulu = lazy(() => import("./pages/ndt-erp-bintulu"));
const NDTErp_kerteh = lazy(() => import("./pages/ndt-erp-kerteh"));
const NDTErp_kemaman = lazy(() => import("./pages/ndt-erp-kemaman"));
const NDTErp_miri = lazy(() => import("./pages/ndt-erp-miri"));
const NDTErp_jurong_island = lazy(() => import("./pages/ndt-erp-jurong-island"));
const NDTErp_port_hedland = lazy(() => import("./pages/ndt-erp-port-hedland"));
const NDTErp_port_kembla = lazy(() => import("./pages/ndt-erp-port-kembla"));
const NDTErp_whyalla = lazy(() => import("./pages/ndt-erp-whyalla"));
const NDTErp_grangemouth = lazy(() => import("./pages/ndt-erp-grangemouth"));
const NDTErp_stanlow = lazy(() => import("./pages/ndt-erp-stanlow"));
const NDTErp_fawley = lazy(() => import("./pages/ndt-erp-fawley"));
const NDTErp_immingham = lazy(() => import("./pages/ndt-erp-immingham"));
const NDTErp_teesside = lazy(() => import("./pages/ndt-erp-teesside"));
const NDTErp_mongstad = lazy(() => import("./pages/ndt-erp-mongstad"));
const NDTErp_karsto = lazy(() => import("./pages/ndt-erp-karsto"));
const NDTErp_trondheim = lazy(() => import("./pages/ndt-erp-trondheim"));
const NDTErp_sarnia = lazy(() => import("./pages/ndt-erp-sarnia"));
const NDTErp_hamilton_ontario = lazy(() => import("./pages/ndt-erp-hamilton-ontario"));
const NDTErp_fort_saskatchewan = lazy(() => import("./pages/ndt-erp-fort-saskatchewan"));
const NDTErp_lloydminster = lazy(() => import("./pages/ndt-erp-lloydminster"));
const NDTErp_texas = lazy(() => import("./pages/ndt-erp-texas"));
const NDTErp_louisiana = lazy(() => import("./pages/ndt-erp-louisiana"));
const NDTErp_california = lazy(() => import("./pages/ndt-erp-california"));
const NDTErp_alaska = lazy(() => import("./pages/ndt-erp-alaska"));
const NDTErp_north_dakota = lazy(() => import("./pages/ndt-erp-north-dakota"));
// === ERP state-level expansion 2026-08-11 — 13 zero-presence states ===
const NDTErp_arkansas = lazy(() => import("./pages/ndt-erp-arkansas"));
const NDTErp_delaware = lazy(() => import("./pages/ndt-erp-delaware"));
const NDTErp_hawaii = lazy(() => import("./pages/ndt-erp-hawaii"));
const NDTErp_idaho = lazy(() => import("./pages/ndt-erp-idaho"));
const NDTErp_iowa = lazy(() => import("./pages/ndt-erp-iowa"));
const NDTErp_nebraska = lazy(() => import("./pages/ndt-erp-nebraska"));
const NDTErp_nevada = lazy(() => import("./pages/ndt-erp-nevada"));
const NDTErp_new_hampshire = lazy(() => import("./pages/ndt-erp-new-hampshire"));
const NDTErp_new_mexico = lazy(() => import("./pages/ndt-erp-new-mexico"));
const NDTErp_rhode_island = lazy(() => import("./pages/ndt-erp-rhode-island"));
const NDTErp_south_dakota = lazy(() => import("./pages/ndt-erp-south-dakota"));
const NDTErp_vermont = lazy(() => import("./pages/ndt-erp-vermont"));
const NDTErp_west_virginia = lazy(() => import("./pages/ndt-erp-west-virginia"));
const NDTErp_ohio = lazy(() => import("./pages/ndt-erp-ohio"));
const NDTErp_pennsylvania = lazy(() => import("./pages/ndt-erp-pennsylvania"));
const NDTErp_alberta = lazy(() => import("./pages/ndt-erp-alberta"));
const NDTErp_ontario = lazy(() => import("./pages/ndt-erp-ontario"));
const NDTErp_iraq = lazy(() => import("./pages/ndt-erp-iraq"));
const NDTErp_kazakhstan = lazy(() => import("./pages/ndt-erp-kazakhstan"));
const NDTErp_azerbaijan = lazy(() => import("./pages/ndt-erp-azerbaijan"));
const NDTErp_turkey = lazy(() => import("./pages/ndt-erp-turkey"));
const NDTErp_greece = lazy(() => import("./pages/ndt-erp-greece"));
const NDTErp_cyprus = lazy(() => import("./pages/ndt-erp-cyprus"));
const NDTErp_israel = lazy(() => import("./pages/ndt-erp-israel"));
const NDTErp_tunisia = lazy(() => import("./pages/ndt-erp-tunisia"));
const NDTErp_mozambique = lazy(() => import("./pages/ndt-erp-mozambique"));
const NDTErp_tanzania = lazy(() => import("./pages/ndt-erp-tanzania"));
const NDTErp_ghana = lazy(() => import("./pages/ndt-erp-ghana"));
const NDTErp_gabon = lazy(() => import("./pages/ndt-erp-gabon"));
const NDTErp_senegal = lazy(() => import("./pages/ndt-erp-senegal"));
const NDTErp_ivory_coast = lazy(() => import("./pages/ndt-erp-ivory-coast"));
const NDTErp_suriname = lazy(() => import("./pages/ndt-erp-suriname"));
const NDTErp_guyana = lazy(() => import("./pages/ndt-erp-guyana"));
const NDTErp_panama = lazy(() => import("./pages/ndt-erp-panama"));
const NDTErp_ecuador = lazy(() => import("./pages/ndt-erp-ecuador"));
const NDTErp_bangladesh = lazy(() => import("./pages/ndt-erp-bangladesh"));
const NDTErp_sri_lanka = lazy(() => import("./pages/ndt-erp-sri-lanka"));
const NDTErp_pakistan = lazy(() => import("./pages/ndt-erp-pakistan"));
const NDTErp_myanmar = lazy(() => import("./pages/ndt-erp-myanmar"));
const NDTErp_mongolia = lazy(() => import("./pages/ndt-erp-mongolia"));
// === Comparison + Industry + State expansion 2026-05-23 ===
const OdooVsSAPNdtCompanies = lazy(() => import("./pages/erp/atlantis-erp-vs-sap-ndt-companies"));
const OdooVsNetSuiteNdtCompanies = lazy(() => import("./pages/erp/atlantis-erp-vs-netsuite-ndt-companies"));
const OdooVsOracleNdtCompanies = lazy(() => import("./pages/erp/atlantis-erp-vs-oracle-ndt-companies"));
const CrmForPipelineIntegrityServices = lazy(() => import("./pages/erp/crm-for-pipeline-integrity-services"));
const CmmsForAerospaceQualityControl = lazy(() => import("./pages/erp/cmms-for-aerospace-quality-control"));
const QualityManagementForWeldingFabricationShops = lazy(() => import("./pages/erp/quality-management-for-welding-fabrication-shops"));
const ProjectManagementForOilfieldServices = lazy(() => import("./pages/erp/project-management-for-oilfield-services"));
const CertificationTrackingForCalibrationLaboratories = lazy(() => import("./pages/erp/certification-tracking-for-calibration-laboratories"));
const InventoryManagementForMarineSurveyCompanies = lazy(() => import("./pages/erp/inventory-management-for-marine-survey-companies"));
const FieldServiceForConstructionQualityAssurance = lazy(() => import("./pages/erp/field-service-for-construction-quality-assurance"));
const AuditManagementForMetrologyLaboratories = lazy(() => import("./pages/erp/audit-management-for-metrology-laboratories"));
const DocumentControlForEnvironmentalTestingLabs = lazy(() => import("./pages/erp/document-control-for-environmental-testing-labs"));
const HrPayrollForGeotechnicalEngineering = lazy(() => import("./pages/erp/hr-payroll-for-geotechnical-engineering"));
// === ERP day-1 expansion 2026-05-24 ===
const CrmForMarineSurveyCompanies = lazy(() => import("./pages/erp/crm-for-marine-survey-companies"));
const CrmForCalibrationLaboratories = lazy(() => import("./pages/erp/crm-for-calibration-laboratories"));
const CrmForAerospaceQualityControl = lazy(() => import("./pages/erp/crm-for-aerospace-quality-control"));
const CrmForEnvironmentalTestingLabs = lazy(() => import("./pages/erp/crm-for-environmental-testing-labs"));
const CmmsForPipelineIntegrityServices = lazy(() => import("./pages/erp/cmms-for-pipeline-integrity-services"));
const CmmsForWeldingFabricationShops = lazy(() => import("./pages/erp/cmms-for-welding-fabrication-shops"));
const CmmsForOilfieldServices = lazy(() => import("./pages/erp/cmms-for-oilfield-services"));
const CmmsForMetrologyLaboratories = lazy(() => import("./pages/erp/cmms-for-metrology-laboratories"));
const InventoryManagementForPipelineIntegrityServices = lazy(() => import("./pages/erp/inventory-management-for-pipeline-integrity-services"));
const InventoryManagementForWeldingFabricationShops = lazy(() => import("./pages/erp/inventory-management-for-welding-fabrication-shops"));
const InventoryManagementForEnvironmentalTestingLabs = lazy(() => import("./pages/erp/inventory-management-for-environmental-testing-labs"));
const ProjectManagementForAerospaceQualityControl = lazy(() => import("./pages/erp/project-management-for-aerospace-quality-control"));
const ProjectManagementForCalibrationLaboratories = lazy(() => import("./pages/erp/project-management-for-calibration-laboratories"));
const ProjectManagementForMarineSurveyCompanies = lazy(() => import("./pages/erp/project-management-for-marine-survey-companies"));
const QualityManagementForPipelineIntegrityServices = lazy(() => import("./pages/erp/quality-management-for-pipeline-integrity-services"));
const QualityManagementForCalibrationLaboratories = lazy(() => import("./pages/erp/quality-management-for-calibration-laboratories"));
const QualityManagementForAerospaceQualityControl = lazy(() => import("./pages/erp/quality-management-for-aerospace-quality-control"));
const QualityManagementForMarineSurveyCompanies = lazy(() => import("./pages/erp/quality-management-for-marine-survey-companies"));
const DocumentControlForPipelineIntegrityServices = lazy(() => import("./pages/erp/document-control-for-pipeline-integrity-services"));
const DocumentControlForCalibrationLaboratories = lazy(() => import("./pages/erp/document-control-for-calibration-laboratories"));
const DocumentControlForAerospaceQualityControl = lazy(() => import("./pages/erp/document-control-for-aerospace-quality-control"));
const AuditManagementForPipelineIntegrityServices = lazy(() => import("./pages/erp/audit-management-for-pipeline-integrity-services"));
const AuditManagementForCalibrationLaboratories = lazy(() => import("./pages/erp/audit-management-for-calibration-laboratories"));
const CertificationTrackingForPipelineIntegrityServices = lazy(() => import("./pages/erp/certification-tracking-for-pipeline-integrity-services"));
const CertificationTrackingForWeldingFabricationShops = lazy(() => import("./pages/erp/certification-tracking-for-welding-fabrication-shops"));
const CertificationTrackingForAerospaceQualityControl = lazy(() => import("./pages/erp/certification-tracking-for-aerospace-quality-control"));
const HrPayrollForPipelineIntegrityServices = lazy(() => import("./pages/erp/hr-payroll-for-pipeline-integrity-services"));
const HrPayrollForWeldingFabricationShops = lazy(() => import("./pages/erp/hr-payroll-for-welding-fabrication-shops"));
const FieldServiceForPipelineIntegrityServices = lazy(() => import("./pages/erp/field-service-for-pipeline-integrity-services"));
const HelpdeskForNdtInspectionCompanies = lazy(() => import("./pages/erp/helpdesk-for-ndt-inspection-companies"));
// city-combo pages day-1 (crm/cmms/inventory-management/accounting/project-management × hyderabad/chennai/delhi/riyadh)
const ErpCrmNdtHyderabad = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-hyderabad"));
const ErpCrmNdtChennai = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-chennai"));
const ErpCrmNdtDelhi = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-delhi"));
const ErpCrmNdtRiyadh = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-riyadh"));
const ErpCmmsNdtHyderabad = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-hyderabad"));
const ErpCmmsNdtChennai = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-chennai"));
const ErpCmmsNdtDelhi = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-delhi"));
const ErpCmmsNdtRiyadh = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-riyadh"));
const ErpInventoryNdtHyderabad = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-hyderabad"));
const ErpInventoryNdtChennai = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-chennai"));
const ErpInventoryNdtDelhi = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-delhi"));
const ErpInventoryNdtRiyadh = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-riyadh"));
const ErpAccountingNdtHyderabad = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-hyderabad"));
const ErpAccountingNdtChennai = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-chennai"));
const ErpAccountingNdtDelhi = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-delhi"));
const ErpAccountingNdtRiyadh = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-riyadh"));
const ErpProjectMgmtNdtHyderabad = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-hyderabad"));
const ErpProjectMgmtNdtChennai = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-chennai"));
const ErpProjectMgmtNdtDelhi = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-delhi"));
const ErpProjectMgmtNdtRiyadh = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-riyadh"));
// === END ERP day-1 expansion 2026-05-24 ===
// === ERP day-2 expansion 2026-05-25 ===
// CRM × 5 countries
const CrmErpForSaudiArabia = lazy(() => import("./pages/erp/crm-erp-for-saudi-arabia"));
const CrmErpForUae = lazy(() => import("./pages/erp/crm-erp-for-uae"));
const CrmErpForIndia = lazy(() => import("./pages/erp/crm-erp-for-india"));
const CrmErpForMalaysia = lazy(() => import("./pages/erp/crm-erp-for-malaysia"));
const CrmErpForSingapore = lazy(() => import("./pages/erp/crm-erp-for-singapore"));
// CMMS × 5 countries
const CmmsForSaudiArabia = lazy(() => import("./pages/erp/cmms-for-saudi-arabia"));
const CmmsForUae = lazy(() => import("./pages/erp/cmms-for-uae"));
const CmmsForIndia = lazy(() => import("./pages/erp/cmms-for-india"));
const CmmsForMalaysia = lazy(() => import("./pages/erp/cmms-for-malaysia"));
const CmmsForSingapore = lazy(() => import("./pages/erp/cmms-for-singapore"));
// Inventory Management × 5 countries
const InventoryManagementErpForSaudiArabia = lazy(() => import("./pages/erp/inventory-management-erp-for-saudi-arabia"));
const InventoryManagementErpForUae = lazy(() => import("./pages/erp/inventory-management-erp-for-uae"));
const InventoryManagementErpForIndia = lazy(() => import("./pages/erp/inventory-management-erp-for-india"));
const InventoryManagementErpForMalaysia = lazy(() => import("./pages/erp/inventory-management-erp-for-malaysia"));
const InventoryManagementErpForSingapore = lazy(() => import("./pages/erp/inventory-management-erp-for-singapore"));
// Project Management × 5 countries
const ProjectManagementErpForSaudiArabia = lazy(() => import("./pages/erp/project-management-erp-for-saudi-arabia"));
const ProjectManagementErpForUae = lazy(() => import("./pages/erp/project-management-erp-for-uae"));
const ProjectManagementErpForIndia = lazy(() => import("./pages/erp/project-management-erp-for-india"));
const ProjectManagementErpForMalaysia = lazy(() => import("./pages/erp/project-management-erp-for-malaysia"));
const ProjectManagementErpForSingapore = lazy(() => import("./pages/erp/project-management-erp-for-singapore"));
// Accounting × 5 countries
const AccountingErpForSaudiArabia = lazy(() => import("./pages/erp/accounting-erp-for-saudi-arabia"));
const AccountingErpForUae = lazy(() => import("./pages/erp/accounting-erp-for-uae"));
const AccountingErpForIndia = lazy(() => import("./pages/erp/accounting-erp-for-india"));
const AccountingErpForMalaysia = lazy(() => import("./pages/erp/accounting-erp-for-malaysia"));
const AccountingErpForSingapore = lazy(() => import("./pages/erp/accounting-erp-for-singapore"));
// 15 blog posts
const BlogAffordableCRMForNDT = lazy(() => import("./pages/blog/affordable-crm-for-ndt-inspection-companies-2026"));
const BlogAffordableCMMSForSmallBusiness = lazy(() => import("./pages/blog/affordable-cmms-for-small-business-inspection-2026"));
const BlogAffordableERPFabrication = lazy(() => import("./pages/blog/affordable-erp-for-fabrication-shops-2026"));
const BlogAffordableERPCalibration = lazy(() => import("./pages/blog/affordable-erp-for-calibration-laboratories-2026"));
const BlogAffordableERPPipeline = lazy(() => import("./pages/blog/affordable-erp-for-pipeline-companies-2026"));
const BlogAffordableERPOilfield = lazy(() => import("./pages/blog/affordable-erp-for-oilfield-services-2026"));
const BlogAffordableERPMarine = lazy(() => import("./pages/blog/affordable-erp-for-marine-survey-2026"));
const BlogAffordableERPEnvLab = lazy(() => import("./pages/blog/affordable-erp-for-environmental-testing-labs-2026"));
const BlogAffordableERPMetrology = lazy(() => import("./pages/blog/affordable-erp-for-metrology-laboratories-2026"));
const BlogAffordableERPAerospace = lazy(() => import("./pages/blog/affordable-erp-for-aerospace-quality-control-2026"));
const BlogCheapestCMMS = lazy(() => import("./pages/blog/cheapest-cmms-software-2026"));
const BlogCheapestCRMEngineering = lazy(() => import("./pages/blog/cheapest-crm-for-engineering-services"));
const BlogBestAffordableERPComparison = lazy(() => import("./pages/blog/best-affordable-erp-software-comparison-2026"));
const BlogOdooERPPricing = lazy(() => import("./pages/blog/odoo-erp-pricing-explained-2026"));
const BlogAtlantisVsZohoVsMonday = lazy(() => import("./pages/blog/atlantis-vs-zoho-vs-monday-erp-comparison"));
// === END ERP day-2 expansion 2026-05-25 ===
// === Day-3 Phase 3 expansion 2026-06-13 — 7 Atlantis ERP pillars + 5 EC hubs + 4 consulting service pages ===
const AiMarketingForNdtCompanies = lazy(() => import("./pages/erp/ai-marketing-for-ndt-companies"));
const InspectionProceduresManagementSoftware = lazy(() => import("./pages/erp/inspection-procedures-management-software"));
const NdtCertificatesManagementSoftware = lazy(() => import("./pages/erp/ndt-certificates-management-software"));
const ElearningPlatformForNdtTraining = lazy(() => import("./pages/erp/elearning-platform-for-ndt-training"));
const SurveysSoftwareForNdtCompanies = lazy(() => import("./pages/erp/surveys-software-for-ndt-companies"));
const DashboardsAndKpisForNdtCompanies = lazy(() => import("./pages/erp/dashboards-and-kpis-for-ndt-companies"));
const ConstructionErpSingapore = lazy(() => import("./pages/erp/construction-erp-singapore"));
const OilGasErpMalaysia = lazy(() => import("./pages/erp/oil-gas-erp-malaysia"));
const CoatingIndustryErp = lazy(() => import("./pages/erp/coating-industry-erp"));
const WorkOrderManagementSingapore = lazy(() => import("./pages/erp/work-order-management-singapore"));
const AsntLevelIiiConsultingServices = lazy(() => import("./pages/consulting/AsntLevelIiiConsultingServices"));
const Api653TankInspectorServices = lazy(() => import("./pages/consulting/Api653TankInspectorServices"));
const Api570PipingInspectorServices = lazy(() => import("./pages/consulting/Api570PipingInspectorServices"));
const Api510PressureVesselInspectorServices = lazy(() => import("./pages/consulting/Api510PressureVesselInspectorServices"));
// === END Day-3 Phase 3 expansion 2026-06-13 ===
const NDTErp_maharashtra = lazy(() => import("./pages/ndt-erp-maharashtra"));
const NDTErp_gujarat = lazy(() => import("./pages/ndt-erp-gujarat"));
const NDTErp_tamil_nadu = lazy(() => import("./pages/ndt-erp-tamil-nadu"));
const NDTErp_karnataka = lazy(() => import("./pages/ndt-erp-karnataka"));
const NDTErp_telangana = lazy(() => import("./pages/ndt-erp-telangana"));
const NDTErp_andhra_pradesh = lazy(() => import("./pages/ndt-erp-andhra-pradesh"));
const NDTErp_kerala = lazy(() => import("./pages/ndt-erp-kerala"));
const NDTErp_west_bengal = lazy(() => import("./pages/ndt-erp-west-bengal"));
const NDTErp_new_york_state = lazy(() => import("./pages/ndt-erp-new-york-state"));
const NDTErp_florida = lazy(() => import("./pages/ndt-erp-florida"));
const NDTErp_illinois = lazy(() => import("./pages/ndt-erp-illinois"));
const NDTErp_michigan = lazy(() => import("./pages/ndt-erp-michigan"));
const NDTErp_colorado = lazy(() => import("./pages/ndt-erp-colorado"));
// === END Comparison + Industry + State expansion 2026-05-23 ===
const CrmForNdtCompanies = lazy(() => import("./pages/erp/crm-for-ndt-companies"));
const EmailMarketingSoftwareForNdt = lazy(() => import("./pages/erp/email-marketing-software-for-ndt"));
const MarketingAutomationForNdtCompanies = lazy(() => import("./pages/erp/marketing-automation-for-ndt-companies"));
const SalesManagementForInspectionCompanies = lazy(() => import("./pages/erp/sales-management-for-inspection-companies"));
const InventoryManagementForNdtCompanies = lazy(() => import("./pages/erp/inventory-management-for-ndt-companies"));
const AccountingSoftwareForNdtCompanies = lazy(() => import("./pages/erp/accounting-software-for-ndt-companies"));
const InvoicingSoftwareForNdtCompanies = lazy(() => import("./pages/erp/invoicing-software-for-ndt-companies"));
const ProjectManagementForNdtCompanies = lazy(() => import("./pages/erp/project-management-for-ndt-companies"));
const ManufacturingErpForFabricationShops = lazy(() => import("./pages/erp/manufacturing-erp-for-fabrication-shops"));
const CmmsForInspectionCompanies = lazy(() => import("./pages/erp/cmms-for-inspection-companies"));
const MaintenanceManagementForNdt = lazy(() => import("./pages/erp/maintenance-management-for-ndt"));
const QualityManagementForNdtCompanies = lazy(() => import("./pages/erp/quality-management-for-ndt-companies"));
const DocumentControlForNdtCompanies = lazy(() => import("./pages/erp/document-control-for-ndt-companies"));
const ProcurementForNdtCompanies = lazy(() => import("./pages/erp/procurement-for-ndt-companies"));
const HrPayrollForNdtCompanies = lazy(() => import("./pages/erp/hr-payroll-for-ndt-companies"));
const TimesheetSoftwareForNdtCompanies = lazy(() => import("./pages/erp/timesheet-software-for-ndt-companies"));
const ExpenseTrackingForNdtCompanies = lazy(() => import("./pages/erp/expense-tracking-for-ndt-companies"));
const HelpdeskForNdtCompanies = lazy(() => import("./pages/erp/helpdesk-for-ndt-companies"));
const EcommerceForNdtCompanies = lazy(() => import("./pages/erp/ecommerce-for-ndt-companies"));
const PosForNdtCompanies = lazy(() => import("./pages/erp/pos-for-ndt-companies"));
const FieldServiceManagementForNdt = lazy(() => import("./pages/erp/field-service-management-for-ndt"));
const SubscriptionManagementForNdt = lazy(() => import("./pages/erp/subscription-management-for-ndt"));
const NoCodeCustomizationOdooStudioForNdt = lazy(() => import("./pages/erp/no-code-customization-for-ndt"));
const ApprovalsWorkflowsForNdtCompanies = lazy(() => import("./pages/erp/approvals-workflows-for-ndt-companies"));
const EventsManagementForNdtConferences = lazy(() => import("./pages/erp/events-management-for-ndt-conferences"));
const ErpTriple_crm_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-houston"));
const ErpTriple_crm_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-dubai"));
const ErpTriple_crm_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-abu-dhabi"));
const ErpTriple_crm_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-mumbai"));
const ErpTriple_crm_ndt_inspection_companies_london = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-london"));
const ErpTriple_crm_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-singapore"));
const ErpTriple_crm_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-calgary"));
const ErpTriple_crm_ndt_inspection_companies_perth = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-perth"));
const ErpTriple_crm_ndt_inspection_companies_doha = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-doha"));
const ErpTriple_crm_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp/crm-ndt-inspection-companies-kuala-lumpur"));
const ErpTriple_email_marketing_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/email-marketing-ndt-inspection-companies-houston"));
const ErpTriple_email_marketing_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/email-marketing-ndt-inspection-companies-dubai"));
const ErpTriple_email_marketing_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp/email-marketing-ndt-inspection-companies-abu-dhabi"));
const ErpTriple_email_marketing_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/email-marketing-ndt-inspection-companies-mumbai"));
const ErpTriple_email_marketing_ndt_inspection_companies_london = lazy(() => import("./pages/erp/email-marketing-ndt-inspection-companies-london"));
const ErpTriple_email_marketing_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/email-marketing-ndt-inspection-companies-singapore"));
const ErpTriple_email_marketing_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp/email-marketing-ndt-inspection-companies-calgary"));
const ErpTriple_email_marketing_ndt_inspection_companies_perth = lazy(() => import("./pages/erp/email-marketing-ndt-inspection-companies-perth"));
const ErpTriple_email_marketing_ndt_inspection_companies_doha = lazy(() => import("./pages/erp/email-marketing-ndt-inspection-companies-doha"));
const ErpTriple_email_marketing_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp/email-marketing-ndt-inspection-companies-kuala-lumpur"));
const ErpTriple_inventory_management_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-houston"));
const ErpTriple_inventory_management_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-dubai"));
const ErpTriple_inventory_management_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-abu-dhabi"));
const ErpTriple_inventory_management_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-mumbai"));
const ErpTriple_inventory_management_ndt_inspection_companies_london = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-london"));
const ErpTriple_inventory_management_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-singapore"));
const ErpTriple_inventory_management_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-calgary"));
const ErpTriple_inventory_management_ndt_inspection_companies_perth = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-perth"));
const ErpTriple_inventory_management_ndt_inspection_companies_doha = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-doha"));
const ErpTriple_inventory_management_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp/inventory-management-ndt-inspection-companies-kuala-lumpur"));
const ErpTriple_accounting_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-houston"));
const ErpTriple_accounting_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-dubai"));
const ErpTriple_accounting_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-abu-dhabi"));
const ErpTriple_accounting_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-mumbai"));
const ErpTriple_accounting_ndt_inspection_companies_london = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-london"));
const ErpTriple_accounting_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-singapore"));
const ErpTriple_accounting_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-calgary"));
const ErpTriple_accounting_ndt_inspection_companies_perth = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-perth"));
const ErpTriple_accounting_ndt_inspection_companies_doha = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-doha"));
const ErpTriple_accounting_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp/accounting-ndt-inspection-companies-kuala-lumpur"));
const ErpTriple_project_management_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-houston"));
const ErpTriple_project_management_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-dubai"));
const ErpTriple_project_management_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-abu-dhabi"));
const ErpTriple_project_management_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-mumbai"));
const ErpTriple_project_management_ndt_inspection_companies_london = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-london"));
const ErpTriple_project_management_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-singapore"));
const ErpTriple_project_management_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-calgary"));
const ErpTriple_project_management_ndt_inspection_companies_perth = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-perth"));
const ErpTriple_project_management_ndt_inspection_companies_doha = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-doha"));
const ErpTriple_project_management_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp/project-management-ndt-inspection-companies-kuala-lumpur"));
const ErpTriple_manufacturing_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/manufacturing-ndt-inspection-companies-houston"));
const ErpTriple_manufacturing_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/manufacturing-ndt-inspection-companies-dubai"));
const ErpTriple_manufacturing_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp/manufacturing-ndt-inspection-companies-abu-dhabi"));
const ErpTriple_manufacturing_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/manufacturing-ndt-inspection-companies-mumbai"));
const ErpTriple_manufacturing_ndt_inspection_companies_london = lazy(() => import("./pages/erp/manufacturing-ndt-inspection-companies-london"));
const ErpTriple_manufacturing_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/manufacturing-ndt-inspection-companies-singapore"));
const ErpTriple_manufacturing_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp/manufacturing-ndt-inspection-companies-calgary"));
const ErpTriple_manufacturing_ndt_inspection_companies_perth = lazy(() => import("./pages/erp/manufacturing-ndt-inspection-companies-perth"));
const ErpTriple_manufacturing_ndt_inspection_companies_doha = lazy(() => import("./pages/erp/manufacturing-ndt-inspection-companies-doha"));
const ErpTriple_manufacturing_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp/manufacturing-ndt-inspection-companies-kuala-lumpur"));
const ErpTriple_helpdesk_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/helpdesk-ndt-inspection-companies-houston"));
const ErpTriple_helpdesk_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/helpdesk-ndt-inspection-companies-dubai"));
const ErpTriple_helpdesk_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp/helpdesk-ndt-inspection-companies-abu-dhabi"));
const ErpTriple_helpdesk_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/helpdesk-ndt-inspection-companies-mumbai"));
const ErpTriple_helpdesk_ndt_inspection_companies_london = lazy(() => import("./pages/erp/helpdesk-ndt-inspection-companies-london"));
const ErpTriple_helpdesk_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/helpdesk-ndt-inspection-companies-singapore"));
const ErpTriple_helpdesk_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp/helpdesk-ndt-inspection-companies-calgary"));
const ErpTriple_helpdesk_ndt_inspection_companies_perth = lazy(() => import("./pages/erp/helpdesk-ndt-inspection-companies-perth"));
const ErpTriple_helpdesk_ndt_inspection_companies_doha = lazy(() => import("./pages/erp/helpdesk-ndt-inspection-companies-doha"));
const ErpTriple_helpdesk_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp/helpdesk-ndt-inspection-companies-kuala-lumpur"));
const ErpTriple_field_service_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/field-service-ndt-inspection-companies-houston"));
const ErpTriple_field_service_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/field-service-ndt-inspection-companies-dubai"));
const ErpTriple_field_service_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp/field-service-ndt-inspection-companies-abu-dhabi"));
const ErpTriple_field_service_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/field-service-ndt-inspection-companies-mumbai"));
const ErpTriple_field_service_ndt_inspection_companies_london = lazy(() => import("./pages/erp/field-service-ndt-inspection-companies-london"));
const ErpTriple_field_service_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/field-service-ndt-inspection-companies-singapore"));
const ErpTriple_field_service_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp/field-service-ndt-inspection-companies-calgary"));
const ErpTriple_field_service_ndt_inspection_companies_perth = lazy(() => import("./pages/erp/field-service-ndt-inspection-companies-perth"));
const ErpTriple_field_service_ndt_inspection_companies_doha = lazy(() => import("./pages/erp/field-service-ndt-inspection-companies-doha"));
const ErpTriple_field_service_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp/field-service-ndt-inspection-companies-kuala-lumpur"));
const ErpTriple_hr_payroll_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/hr-payroll-ndt-inspection-companies-houston"));
const ErpTriple_hr_payroll_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/hr-payroll-ndt-inspection-companies-dubai"));
const ErpTriple_hr_payroll_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp/hr-payroll-ndt-inspection-companies-abu-dhabi"));
const ErpTriple_hr_payroll_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/hr-payroll-ndt-inspection-companies-mumbai"));
const ErpTriple_hr_payroll_ndt_inspection_companies_london = lazy(() => import("./pages/erp/hr-payroll-ndt-inspection-companies-london"));
const ErpTriple_hr_payroll_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/hr-payroll-ndt-inspection-companies-singapore"));
const ErpTriple_hr_payroll_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp/hr-payroll-ndt-inspection-companies-calgary"));
const ErpTriple_hr_payroll_ndt_inspection_companies_perth = lazy(() => import("./pages/erp/hr-payroll-ndt-inspection-companies-perth"));
const ErpTriple_hr_payroll_ndt_inspection_companies_doha = lazy(() => import("./pages/erp/hr-payroll-ndt-inspection-companies-doha"));
const ErpTriple_hr_payroll_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp/hr-payroll-ndt-inspection-companies-kuala-lumpur"));
const ErpTriple_cmms_ndt_inspection_companies_houston = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-houston"));
const ErpTriple_cmms_ndt_inspection_companies_dubai = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-dubai"));
const ErpTriple_cmms_ndt_inspection_companies_abu_dhabi = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-abu-dhabi"));
const ErpTriple_cmms_ndt_inspection_companies_mumbai = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-mumbai"));
const ErpTriple_cmms_ndt_inspection_companies_london = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-london"));
const ErpTriple_cmms_ndt_inspection_companies_singapore = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-singapore"));
const ErpTriple_cmms_ndt_inspection_companies_calgary = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-calgary"));
const ErpTriple_cmms_ndt_inspection_companies_perth = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-perth"));
const ErpTriple_cmms_ndt_inspection_companies_doha = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-doha"));
const ErpTriple_cmms_ndt_inspection_companies_kuala_lumpur = lazy(() => import("./pages/erp/cmms-ndt-inspection-companies-kuala-lumpur"));
// === END ERP Expansion 2026-05-23 ===

const NDTTrainingSaudiArabia = lazy(() => import("./pages/ndt-training-saudi-arabia"));
const NDTTrainingIndia = lazy(() => import("./pages/ndt-training-india"));
const NDTTrainingOnline = lazy(() => import("./pages/ndt-training-online"));
const NdtSchool = lazy(() => import("./pages/ndt-school"));
const GePredixAlternatives = lazy(() => import("./pages/ge-predix-alternatives"));
const IndustryTrainingPage = lazy(() => import("./components/IndustryTrainingPage"));
const ConsultingIndustryPage = lazy(() => import("./components/ConsultingIndustryPage"));
// @ts-ignore
import { CONSULTING_INDUSTRIES as CIM_IND } from "./data/consulting-industry-matrix.mjs";
// industry x city x region training matrix data (shared with prerender)
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { INDUSTRY_TRAINING as ITM_IND, CITY_CELLS as ITM_CELLS, TRAINING_REGIONS as ITM_REGIONS } from "./data/industry-training-matrix.mjs";
// Product/Solution Pages
const DigitalTwinsOilGasAssets = lazy(() => import("./pages/digital-twins-oil-gas-assets"));
const NDTConsultingLevelIII = lazy(() => import("./pages/ndt-consulting-level-iii"));
const NDTConnectPlatform = lazy(() => import("./pages/ndt-connect-platform"));
const NDTERPSolution = lazy(() => import("./pages/ndt-erp-solution"));
// NDT Reporting Software — per-city deep technical pages
const NDTReportingHouston = lazy(() => import("./pages/ndt-reporting-houston"));
const NDTReportingDubai = lazy(() => import("./pages/ndt-reporting-dubai"));
const NDTReportingAbuDhabi = lazy(() => import("./pages/ndt-reporting-abu-dhabi"));
const NDTReportingSaudiArabia = lazy(() => import("./pages/ndt-reporting-saudi-arabia"));
const NDTReportingCalgary = lazy(() => import("./pages/ndt-reporting-calgary"));
const NDTReportingSingapore = lazy(() => import("./pages/ndt-reporting-singapore"));
const NDTReportingMumbai = lazy(() => import("./pages/ndt-reporting-mumbai"));
const NDTReportingLondon = lazy(() => import("./pages/ndt-reporting-london"));
const NDTReportingPerth = lazy(() => import("./pages/ndt-reporting-perth"));
const NDTReportingDoha = lazy(() => import("./pages/ndt-reporting-doha"));
const NDTReportingKuwait = lazy(() => import("./pages/ndt-reporting-kuwait"));
const NDTReportingMuscat = lazy(() => import("./pages/ndt-reporting-muscat"));
const NDTReportingHyderabad = lazy(() => import("./pages/ndt-reporting-hyderabad"));
const NDTReportingChennai = lazy(() => import("./pages/ndt-reporting-chennai"));
const NDTReportingKualaLumpur = lazy(() => import("./pages/ndt-reporting-kuala-lumpur"));
const NDTReportingLagos = lazy(() => import("./pages/ndt-reporting-lagos"));
const NDTReportingNewOrleans = lazy(() => import("./pages/ndt-reporting-new-orleans"));
const NDTReportingDenver = lazy(() => import("./pages/ndt-reporting-denver"));
const NDTReportingAberdeen = lazy(() => import("./pages/ndt-reporting-aberdeen"));
const NDTReportingOslo = lazy(() => import("./pages/ndt-reporting-oslo"));
const NDTReportingRotterdam = lazy(() => import("./pages/ndt-reporting-rotterdam"));
const NDTReportingManama = lazy(() => import("./pages/ndt-reporting-manama"));
const NDTReportingOdessa = lazy(() => import("./pages/ndt-reporting-odessa"));
const NDTReportingBergen = lazy(() => import("./pages/ndt-reporting-bergen"));
const NDTReportingRasAlKhaimah = lazy(() => import("./pages/ndt-reporting-ras-al-khaimah"));
// Location Consulting Pages
const NDTConsultingHouston = lazy(() => import("./pages/ndt-consulting-houston"));
const NDTConsultingLosAngeles = lazy(() => import("./pages/ndt-consulting-los-angeles"));
const NDTConsultingNewOrleans = lazy(() => import("./pages/ndt-consulting-new-orleans"));
const NDTConsultingDenver = lazy(() => import("./pages/ndt-consulting-denver"));
const NDTConsultingChicago = lazy(() => import("./pages/ndt-consulting-chicago"));
const NDTConsultingDubai = lazy(() => import("./pages/ndt-consulting-dubai"));
const NDTConsultingSaudiArabia = lazy(() => import("./pages/ndt-consulting-saudi-arabia"));
const NDTConsultingQatar = lazy(() => import("./pages/ndt-consulting-qatar"));
const NDTConsultingKuwait = lazy(() => import("./pages/ndt-consulting-kuwait"));
const NDTConsultingAbuDhabi = lazy(() => import("./pages/ndt-consulting-abu-dhabi"));
const NDTConsultingMumbai = lazy(() => import("./pages/ndt-consulting-mumbai"));
const NDTConsultingChennai = lazy(() => import("./pages/ndt-consulting-chennai"));
const NDTConsultingBangalore = lazy(() => import("./pages/ndt-consulting-bangalore"));
const NDTConsultingDelhi = lazy(() => import("./pages/ndt-consulting-delhi"));
const NDTConsultingSingapore = lazy(() => import("./pages/ndt-consulting-singapore"));
const NDTConsultingUK = lazy(() => import("./pages/ndt-consulting-uk"));
const NDTConsultingNorway = lazy(() => import("./pages/ndt-consulting-norway"));
const NDTConsultingCalgary = lazy(() => import("./pages/ndt-consulting-calgary"));
// Additional Location Consulting Pages (50 new)
const NDTConsultingSeattle = lazy(() => import("./pages/ndt-consulting-seattle"));
const NDTConsultingDallas = lazy(() => import("./pages/ndt-consulting-dallas"));
const NDTConsultingPhoenix = lazy(() => import("./pages/ndt-consulting-phoenix"));
const NDTConsultingPhiladelphia = lazy(() => import("./pages/ndt-consulting-philadelphia"));
const NDTConsultingSanFrancisco = lazy(() => import("./pages/ndt-consulting-san-francisco"));
const NDTConsultingDetroit = lazy(() => import("./pages/ndt-consulting-detroit"));
const NDTConsultingPittsburgh = lazy(() => import("./pages/ndt-consulting-pittsburgh"));
const NDTConsultingBatonRouge = lazy(() => import("./pages/ndt-consulting-baton-rouge"));
const NDTConsultingCorpusChristi = lazy(() => import("./pages/ndt-consulting-corpus-christi"));
const NDTConsultingTulsa = lazy(() => import("./pages/ndt-consulting-tulsa"));
const NDTConsultingBeaumont = lazy(() => import("./pages/ndt-consulting-beaumont"));
// 15 New US City Consulting Pages (March 2026)
const NDTConsultingAustin = lazy(() => import("./pages/ndt-consulting-austin"));
const NDTConsultingSanAntonio = lazy(() => import("./pages/ndt-consulting-san-antonio"));
const NDTConsultingFortWorth = lazy(() => import("./pages/ndt-consulting-fort-worth"));
const NDTConsultingMidland = lazy(() => import("./pages/ndt-consulting-midland"));
const NDTConsultingSacramento = lazy(() => import("./pages/ndt-consulting-sacramento"));
const NDTConsultingOrlando = lazy(() => import("./pages/ndt-consulting-orlando"));
const NDTConsultingNorfolk = lazy(() => import("./pages/ndt-consulting-norfolk"));
const NDTConsultingHuntsville = lazy(() => import("./pages/ndt-consulting-huntsville"));
const NDTConsultingMobile = lazy(() => import("./pages/ndt-consulting-mobile"));
const NDTConsultingOklahomaCity = lazy(() => import("./pages/ndt-consulting-oklahoma-city"));
const NDTConsultingColoradoSprings = lazy(() => import("./pages/ndt-consulting-colorado-springs"));
const NDTConsultingSavannah = lazy(() => import("./pages/ndt-consulting-savannah"));
const NDTConsultingRaleigh = lazy(() => import("./pages/ndt-consulting-raleigh"));
const NDTConsultingNashville = lazy(() => import("./pages/ndt-consulting-nashville"));
const NDTConsultingLakeCharles = lazy(() => import("./pages/ndt-consulting-lake-charles"));
// 20 US State Consulting Pages (March 2026)
const NDTConsultingTexasState = lazy(() => import("./pages/ndt-consulting-texas-state"));
const NDTConsultingCaliforniaState = lazy(() => import("./pages/ndt-consulting-california-state"));
const NDTConsultingLouisianaState = lazy(() => import("./pages/ndt-consulting-louisiana-state"));
const NDTConsultingOhioState = lazy(() => import("./pages/ndt-consulting-ohio-state"));
const NDTConsultingPennsylvaniaState = lazy(() => import("./pages/ndt-consulting-pennsylvania-state"));
const NDTConsultingColoradoState = lazy(() => import("./pages/ndt-consulting-colorado-state"));
const NDTConsultingMichiganState = lazy(() => import("./pages/ndt-consulting-michigan-state"));
const NDTConsultingIllinoisState = lazy(() => import("./pages/ndt-consulting-illinois-state"));
const NDTConsultingNewYorkState = lazy(() => import("./pages/ndt-consulting-new-york-state"));
const NDTConsultingFloridaState = lazy(() => import("./pages/ndt-consulting-florida-state"));
const NDTConsultingWashingtonState = lazy(() => import("./pages/ndt-consulting-washington-state"));
const NDTConsultingGeorgiaState = lazy(() => import("./pages/ndt-consulting-georgia-state"));
const NDTConsultingNewJerseyState = lazy(() => import("./pages/ndt-consulting-new-jersey-state"));
const NDTConsultingNorthCarolinaState = lazy(() => import("./pages/ndt-consulting-north-carolina-state"));
const NDTConsultingVirginiaState = lazy(() => import("./pages/ndt-consulting-virginia-state"));
const NDTConsultingTennesseeState = lazy(() => import("./pages/ndt-consulting-tennessee-state"));
const NDTConsultingAlabamaState = lazy(() => import("./pages/ndt-consulting-alabama-state"));
const NDTConsultingOklahomaState = lazy(() => import("./pages/ndt-consulting-oklahoma-state"));
const NDTConsultingMinnesotaState = lazy(() => import("./pages/ndt-consulting-minnesota-state"));
const NDTConsultingWisconsinState = lazy(() => import("./pages/ndt-consulting-wisconsin-state"));
const NDTConsultingArkansasState = lazy(() => import("./pages/ndt-consulting-arkansas-state"));
const NDTConsultingConnecticutState = lazy(() => import("./pages/ndt-consulting-connecticut-state"));
const NDTConsultingDelawareState = lazy(() => import("./pages/ndt-consulting-delaware-state"));
const NDTConsultingHawaiiState = lazy(() => import("./pages/ndt-consulting-hawaii-state"));
const NDTConsultingIdahoState = lazy(() => import("./pages/ndt-consulting-idaho-state"));
const NDTConsultingIowaState = lazy(() => import("./pages/ndt-consulting-iowa-state"));
const NDTConsultingKansasState = lazy(() => import("./pages/ndt-consulting-kansas-state"));
const NDTConsultingMaineState = lazy(() => import("./pages/ndt-consulting-maine-state"));
const NDTConsultingMississippiState = lazy(() => import("./pages/ndt-consulting-mississippi-state"));
const NDTConsultingNebraskaState = lazy(() => import("./pages/ndt-consulting-nebraska-state"));
const NDTConsultingNevadaState = lazy(() => import("./pages/ndt-consulting-nevada-state"));
const NDTConsultingNewHampshireState = lazy(() => import("./pages/ndt-consulting-new-hampshire-state"));
const NDTConsultingNewMexicoState = lazy(() => import("./pages/ndt-consulting-new-mexico-state"));
const NDTConsultingRhodeIslandState = lazy(() => import("./pages/ndt-consulting-rhode-island-state"));
const NDTConsultingSouthCarolinaState = lazy(() => import("./pages/ndt-consulting-south-carolina-state"));
const NDTConsultingSouthDakotaState = lazy(() => import("./pages/ndt-consulting-south-dakota-state"));
const NDTConsultingVermontState = lazy(() => import("./pages/ndt-consulting-vermont-state"));
const NDTConsultingWestVirginiaState = lazy(() => import("./pages/ndt-consulting-west-virginia-state"));

const NDTConsultingBahrain = lazy(() => import("./pages/ndt-consulting-bahrain"));
const NDTConsultingOman = lazy(() => import("./pages/ndt-consulting-oman"));
const NDTConsultingJubail = lazy(() => import("./pages/ndt-consulting-jubail"));
const NDTConsultingYanbu = lazy(() => import("./pages/ndt-consulting-yanbu"));
const NDTConsultingDammam = lazy(() => import("./pages/ndt-consulting-dammam"));
const NDTConsultingKolkata = lazy(() => import("./pages/ndt-consulting-kolkata"));
const NDTConsultingAhmedabad = lazy(() => import("./pages/ndt-consulting-ahmedabad"));
const NDTConsultingJamnagar = lazy(() => import("./pages/ndt-consulting-jamnagar"));
const NDTConsultingVizag = lazy(() => import("./pages/ndt-consulting-vizag"));
const NDTConsultingKochi = lazy(() => import("./pages/ndt-consulting-kochi"));
const NDTConsultingMalaysia = lazy(() => import("./pages/ndt-consulting-malaysia"));
const NDTConsultingIndonesia = lazy(() => import("./pages/ndt-consulting-indonesia"));
const NDTConsultingThailand = lazy(() => import("./pages/ndt-consulting-thailand"));
const NDTConsultingVietnam = lazy(() => import("./pages/ndt-consulting-vietnam"));
const NDTConsultingPhilippines = lazy(() => import("./pages/ndt-consulting-philippines"));
const NDTConsultingSouthKorea = lazy(() => import("./pages/ndt-consulting-south-korea"));
const NDTConsultingJapan = lazy(() => import("./pages/ndt-consulting-japan"));
const NDTConsultingTaiwan = lazy(() => import("./pages/ndt-consulting-taiwan"));
const NDTConsultingAustralia = lazy(() => import("./pages/ndt-consulting-australia"));
const NDTConsultingNewZealand = lazy(() => import("./pages/ndt-consulting-new-zealand"));
const NDTConsultingGermany = lazy(() => import("./pages/ndt-consulting-germany"));
const NDTConsultingNetherlands = lazy(() => import("./pages/ndt-consulting-netherlands"));
const NDTConsultingFrance = lazy(() => import("./pages/ndt-consulting-france"));
const NDTConsultingItaly = lazy(() => import("./pages/ndt-consulting-italy"));
const NDTConsultingSpain = lazy(() => import("./pages/ndt-consulting-spain"));
const NDTConsultingBelgium = lazy(() => import("./pages/ndt-consulting-belgium"));
const NDTConsultingScotland = lazy(() => import("./pages/ndt-consulting-scotland"));
const NDTConsultingAberdeen = lazy(() => import("./pages/ndt-consulting-aberdeen"));
const NDTConsultingEdmonton = lazy(() => import("./pages/ndt-consulting-edmonton"));
const NDTConsultingToronto = lazy(() => import("./pages/ndt-consulting-toronto"));
const NDTConsultingVancouver = lazy(() => import("./pages/ndt-consulting-vancouver"));
const NDTConsultingMexicoCity = lazy(() => import("./pages/ndt-consulting-mexico-city"));
const NDTConsultingBrazil = lazy(() => import("./pages/ndt-consulting-brazil"));
const NDTConsultingArgentina = lazy(() => import("./pages/ndt-consulting-argentina"));
const NDTConsultingColombia = lazy(() => import("./pages/ndt-consulting-colombia"));
const NDTConsultingTrinidad = lazy(() => import("./pages/ndt-consulting-trinidad"));
const NDTConsultingNigeria = lazy(() => import("./pages/ndt-consulting-nigeria"));
const NDTConsultingSouthAfrica = lazy(() => import("./pages/ndt-consulting-south-africa"));
const NDTConsultingEgypt = lazy(() => import("./pages/ndt-consulting-egypt"));
const NDTConsultingAngola = lazy(() => import("./pages/ndt-consulting-angola"));
const NDTConsultingAlgeria = lazy(() => import("./pages/ndt-consulting-algeria"));
// New City Consulting Pages
const NDTConsultingPerth = lazy(() => import("./pages/ndt-consulting-perth"));
const NDTConsultingMelbourne = lazy(() => import("./pages/ndt-consulting-melbourne"));
const NDTConsultingSydney = lazy(() => import("./pages/ndt-consulting-sydney"));
const NDTConsultingBrisbane = lazy(() => import("./pages/ndt-consulting-brisbane"));
const NDTConsultingBeijing = lazy(() => import("./pages/ndt-consulting-beijing"));
const NDTConsultingShanghai = lazy(() => import("./pages/ndt-consulting-shanghai"));
const NDTConsultingShenzhen = lazy(() => import("./pages/ndt-consulting-shenzhen"));
const NDTConsultingHongKong = lazy(() => import("./pages/ndt-consulting-hong-kong"));
const NDTConsultingTaipei = lazy(() => import("./pages/ndt-consulting-taipei"));
const NDTConsultingManila = lazy(() => import("./pages/ndt-consulting-manila"));
const NDTConsultingJakarta = lazy(() => import("./pages/ndt-consulting-jakarta"));
const NDTConsultingBangkok = lazy(() => import("./pages/ndt-consulting-bangkok"));
const NDTConsultingHoChiMinh = lazy(() => import("./pages/ndt-consulting-ho-chi-minh"));
const NDTConsultingSaoPaulo = lazy(() => import("./pages/ndt-consulting-sao-paulo"));
const NDTConsultingRioDeJaneiro = lazy(() => import("./pages/ndt-consulting-rio-de-janeiro"));
const NDTConsultingBuenosAires = lazy(() => import("./pages/ndt-consulting-buenos-aires"));
const NDTConsultingBogota = lazy(() => import("./pages/ndt-consulting-bogota"));
const NDTConsultingLima = lazy(() => import("./pages/ndt-consulting-lima"));
const NDTConsultingSantiago = lazy(() => import("./pages/ndt-consulting-santiago"));
const NDTConsultingLagos = lazy(() => import("./pages/ndt-consulting-lagos"));
const NDTConsultingJohannesburg = lazy(() => import("./pages/ndt-consulting-johannesburg"));
const NDTConsultingCapeTown = lazy(() => import("./pages/ndt-consulting-cape-town"));
const NDTConsultingNairobi = lazy(() => import("./pages/ndt-consulting-nairobi"));
const NDTConsultingAccra = lazy(() => import("./pages/ndt-consulting-accra"));
const NDTConsultingCasablanca = lazy(() => import("./pages/ndt-consulting-casablanca"));

// === Consulting expansion 2026-05-24 — 20 new high-priority consulting cities ===
const NDTConsultingRiyadh = lazy(() => import("./pages/ndt-consulting-riyadh"));
const NDTConsultingKhobar = lazy(() => import("./pages/ndt-consulting-khobar"));
const NDTConsultingRasTanura = lazy(() => import("./pages/ndt-consulting-ras-tanura"));
const NDTConsultingJebelAli = lazy(() => import("./pages/ndt-consulting-jebel-ali"));
const NDTConsultingMussafah = lazy(() => import("./pages/ndt-consulting-mussafah"));
const NDTConsultingRuwais = lazy(() => import("./pages/ndt-consulting-ruwais"));
const NDTConsultingSharjah = lazy(() => import("./pages/ndt-consulting-sharjah"));
const NDTConsultingFujairah = lazy(() => import("./pages/ndt-consulting-fujairah"));
const NDTConsultingManama = lazy(() => import("./pages/ndt-consulting-manama"));
const NDTConsultingMuscat = lazy(() => import("./pages/ndt-consulting-muscat"));
const NDTConsultingSohar = lazy(() => import("./pages/ndt-consulting-sohar"));
const NDTConsultingDuqm = lazy(() => import("./pages/ndt-consulting-duqm"));
const NDTConsultingPune = lazy(() => import("./pages/ndt-consulting-pune"));
const NDTConsultingVadodara = lazy(() => import("./pages/ndt-consulting-vadodara"));
const NDTConsultingHyderabad = lazy(() => import("./pages/ndt-consulting-hyderabad"));
const NDTConsultingSurat = lazy(() => import("./pages/ndt-consulting-surat"));
const NDTConsultingBaytown = lazy(() => import("./pages/ndt-consulting-baytown"));
const NDTConsultingPortArthur = lazy(() => import("./pages/ndt-consulting-port-arthur"));
const NDTConsultingBalikpapan = lazy(() => import("./pages/ndt-consulting-balikpapan"));
const NDTConsultingFortMcmurray = lazy(() => import("./pages/ndt-consulting-fort-mcmurray"));
// === /Consulting expansion 2026-05-24 ===

// === Consulting day-2 expansion 2026-05-25 ===
const NDTConsultingGalveston = lazy(() => import("./pages/ndt-consulting-galveston"));
const NDTConsultingOdessaTexas = lazy(() => import("./pages/ndt-consulting-odessa-texas"));
const NDTConsultingPasadenaTexas = lazy(() => import("./pages/ndt-consulting-pasadena-texas"));
const NDTConsultingDeerPark = lazy(() => import("./pages/ndt-consulting-deer-park"));
const NDTConsultingSugarLand = lazy(() => import("./pages/ndt-consulting-sugar-land"));
const NDTConsultingKhurais = lazy(() => import("./pages/ndt-consulting-khurais"));
const NDTConsultingShaybah = lazy(() => import("./pages/ndt-consulting-shaybah"));
const NDTConsultingAlZour = lazy(() => import("./pages/ndt-consulting-al-zour"));
const NDTConsultingCilacap = lazy(() => import("./pages/ndt-consulting-cilacap"));
const NDTConsultingPengerang = lazy(() => import("./pages/ndt-consulting-pengerang"));
const NDTConsultingBintulu = lazy(() => import("./pages/ndt-consulting-bintulu"));
const NDTConsultingHamiltonOntario = lazy(() => import("./pages/ndt-consulting-hamilton-ontario"));
const NDTConsultingSarnia = lazy(() => import("./pages/ndt-consulting-sarnia"));
const NDTConsultingFortSaskatchewan = lazy(() => import("./pages/ndt-consulting-fort-saskatchewan"));
const NDTConsultingPortHedland = lazy(() => import("./pages/ndt-consulting-port-hedland"));
// Service-line pages
const ConsultingRbiProgramDesign = lazy(() => import("./pages/consulting/rbi-program-design"));
const RbiSection = lazy(() => import("./pages/RbiSection")); // 2026-11-23 RBI section
const ReportValidationSection = lazy(() => import("./pages/ReportValidationSection")); // 2026-11-23 report validation section
const ConsultingFitnessForServiceApi579 = lazy(() => import("./pages/consulting/fitness-for-service-api-579"));
const ConsultingApi510ProgramAudit = lazy(() => import("./pages/consulting/api-510-program-audit"));
const ConsultingNdtTechnicalProcedureDevelopment = lazy(() => import("./pages/consulting/ndt-technical-procedure-development"));
// === /Consulting day-2 expansion 2026-05-25 ===

// Digital Twin Location Pages
const DigitalTwinHouston = lazy(() => import("./pages/digital-twin-houston"));
const DigitalTwinDubai = lazy(() => import("./pages/digital-twin-dubai"));
const DigitalTwinAbuDhabi = lazy(() => import("./pages/digital-twin-abu-dhabi"));
const DigitalTwinSaudiArabia = lazy(() => import("./pages/digital-twin-saudi-arabia"));
const DigitalTwinCalgary = lazy(() => import("./pages/digital-twin-calgary"));
const DigitalTwinSingapore = lazy(() => import("./pages/digital-twin-singapore"));
const DigitalTwinMumbai = lazy(() => import("./pages/digital-twin-mumbai"));
const DigitalTwinLondon = lazy(() => import("./pages/digital-twin-london"));
const DigitalTwinPerth = lazy(() => import("./pages/digital-twin-perth"));
const DtScale_accra = lazy(() => import("./pages/digital-twin-accra"));
const DtScale_gabon = lazy(() => import("./pages/digital-twin-gabon"));
const DtScale_ghana = lazy(() => import("./pages/digital-twin-ghana"));
const DtScale_ivory_coast = lazy(() => import("./pages/digital-twin-ivory-coast"));
const DtScale_mozambique = lazy(() => import("./pages/digital-twin-mozambique"));
const DtScale_nairobi = lazy(() => import("./pages/digital-twin-nairobi"));
const DtScale_senegal = lazy(() => import("./pages/digital-twin-senegal"));
const DtScale_tanzania = lazy(() => import("./pages/digital-twin-tanzania"));
const DtScale_balikpapan = lazy(() => import("./pages/digital-twin-balikpapan"));
const DtScale_bangladesh = lazy(() => import("./pages/digital-twin-bangladesh"));
const DtScale_bintulu = lazy(() => import("./pages/digital-twin-bintulu"));
const DtScale_bontang = lazy(() => import("./pages/digital-twin-bontang"));
const DtScale_cilacap = lazy(() => import("./pages/digital-twin-cilacap"));
const DtScale_jurong_island = lazy(() => import("./pages/digital-twin-jurong-island"));
const DtScale_kemaman = lazy(() => import("./pages/digital-twin-kemaman"));
const DtScale_kerteh = lazy(() => import("./pages/digital-twin-kerteh"));
const DtScale_miri = lazy(() => import("./pages/digital-twin-miri"));
const DtScale_mongolia = lazy(() => import("./pages/digital-twin-mongolia"));
const DtScale_myanmar = lazy(() => import("./pages/digital-twin-myanmar"));
const DtScale_pakistan = lazy(() => import("./pages/digital-twin-pakistan"));
const DtScale_sri_lanka = lazy(() => import("./pages/digital-twin-sri-lanka"));
const DtScale_cyprus = lazy(() => import("./pages/digital-twin-cyprus"));
const DtScale_fawley = lazy(() => import("./pages/digital-twin-fawley"));
const DtScale_grangemouth = lazy(() => import("./pages/digital-twin-grangemouth"));
const DtScale_greece = lazy(() => import("./pages/digital-twin-greece"));
const DtScale_immingham = lazy(() => import("./pages/digital-twin-immingham"));
const DtScale_karsto = lazy(() => import("./pages/digital-twin-karsto"));
const DtScale_mongstad = lazy(() => import("./pages/digital-twin-mongstad"));
const DtScale_stanlow = lazy(() => import("./pages/digital-twin-stanlow"));
const DtScale_teesside = lazy(() => import("./pages/digital-twin-teesside"));
const DtScale_trondheim = lazy(() => import("./pages/digital-twin-trondheim"));
const DtScale_turkey = lazy(() => import("./pages/digital-twin-turkey"));
const DtScale_gujarat = lazy(() => import("./pages/digital-twin-gujarat"));
const DtScale_maharashtra = lazy(() => import("./pages/digital-twin-maharashtra"));
const DtScale_tamil_nadu = lazy(() => import("./pages/digital-twin-tamil-nadu"));
const DtScale_karnataka = lazy(() => import("./pages/digital-twin-karnataka"));
const DtScale_kerala = lazy(() => import("./pages/digital-twin-kerala"));
const DtScale_telangana = lazy(() => import("./pages/digital-twin-telangana"));
const DtScale_andhra_pradesh = lazy(() => import("./pages/digital-twin-andhra-pradesh"));
const DtScale_west_bengal = lazy(() => import("./pages/digital-twin-west-bengal"));
const DtScale_visakhapatnam = lazy(() => import("./pages/digital-twin-visakhapatnam"));
const DtScale_abqaiq = lazy(() => import("./pages/digital-twin-abqaiq"));
const DtScale_al_zour = lazy(() => import("./pages/digital-twin-al-zour"));
const DtScale_duqm = lazy(() => import("./pages/digital-twin-duqm"));
const DtScale_fujairah = lazy(() => import("./pages/digital-twin-fujairah"));
const DtScale_iraq = lazy(() => import("./pages/digital-twin-iraq"));
const DtScale_israel = lazy(() => import("./pages/digital-twin-israel"));
const DtScale_khurais = lazy(() => import("./pages/digital-twin-khurais"));
const DtScale_mesaieed = lazy(() => import("./pages/digital-twin-mesaieed"));
const DtScale_mussafah = lazy(() => import("./pages/digital-twin-mussafah"));
const DtScale_ras_laffan = lazy(() => import("./pages/digital-twin-ras-laffan"));
const DtScale_salalah = lazy(() => import("./pages/digital-twin-salalah"));
const DtScale_shaybah = lazy(() => import("./pages/digital-twin-shaybah"));
const DtScale_tunisia = lazy(() => import("./pages/digital-twin-tunisia"));
const DtScale_alberta = lazy(() => import("./pages/digital-twin-alberta"));
const DtScale_azerbaijan = lazy(() => import("./pages/digital-twin-azerbaijan"));
const DtScale_ecuador = lazy(() => import("./pages/digital-twin-ecuador"));
const DtScale_guyana = lazy(() => import("./pages/digital-twin-guyana"));
const DtScale_kazakhstan = lazy(() => import("./pages/digital-twin-kazakhstan"));
const DtScale_ontario = lazy(() => import("./pages/digital-twin-ontario"));
const DtScale_panama = lazy(() => import("./pages/digital-twin-panama"));
const DtScale_port_kembla = lazy(() => import("./pages/digital-twin-port-kembla"));
const DtScale_suriname = lazy(() => import("./pages/digital-twin-suriname"));
const DtScale_alaska = lazy(() => import("./pages/digital-twin-alaska"));
const DtScale_california = lazy(() => import("./pages/digital-twin-california"));
const DtScale_clairton = lazy(() => import("./pages/digital-twin-clairton"));
const DtScale_conroe = lazy(() => import("./pages/digital-twin-conroe"));
const DtScale_detroit = lazy(() => import("./pages/digital-twin-detroit"));
const DtScale_florida = lazy(() => import("./pages/digital-twin-florida"));
const DtScale_hammond = lazy(() => import("./pages/digital-twin-hammond"));
const DtScale_joliet = lazy(() => import("./pages/digital-twin-joliet"));
const DtScale_long_beach = lazy(() => import("./pages/digital-twin-long-beach"));
const DtScale_martinez = lazy(() => import("./pages/digital-twin-martinez"));
const DtScale_new_york_state = lazy(() => import("./pages/digital-twin-new-york-state"));
const DtScale_ohio = lazy(() => import("./pages/digital-twin-ohio"));
const DtScale_pasadena_texas = lazy(() => import("./pages/digital-twin-pasadena-texas"));
const DtScale_pennsylvania = lazy(() => import("./pages/digital-twin-pennsylvania"));
const DtScale_sugar_land = lazy(() => import("./pages/digital-twin-sugar-land"));
const DtScale_torrance = lazy(() => import("./pages/digital-twin-torrance"));
const DtScale_wilmington_california = lazy(() => import("./pages/digital-twin-wilmington-california"));
const DtScale_baytown = lazy(() => import("./pages/digital-twin-baytown"));
const DtScale_carson = lazy(() => import("./pages/digital-twin-carson"));
const DtScale_colorado = lazy(() => import("./pages/digital-twin-colorado"));
const DtScale_dearborn = lazy(() => import("./pages/digital-twin-dearborn"));
const DtScale_east_chicago = lazy(() => import("./pages/digital-twin-east-chicago"));
const DtScale_freeport_texas = lazy(() => import("./pages/digital-twin-freeport-texas"));
const DtScale_huntsville = lazy(() => import("./pages/digital-twin-huntsville"));
const DtScale_la_porte = lazy(() => import("./pages/digital-twin-la-porte"));
const DtScale_louisiana = lazy(() => import("./pages/digital-twin-louisiana"));
const DtScale_michigan = lazy(() => import("./pages/digital-twin-michigan"));
const DtScale_norfolk = lazy(() => import("./pages/digital-twin-norfolk"));
const DtScale_orange_texas = lazy(() => import("./pages/digital-twin-orange-texas"));
const DtScale_paulsboro = lazy(() => import("./pages/digital-twin-paulsboro"));
const DtScale_phoenix = lazy(() => import("./pages/digital-twin-phoenix"));
const DtScale_texas = lazy(() => import("./pages/digital-twin-texas"));
const DtScale_trainer = lazy(() => import("./pages/digital-twin-trainer"));
const DtScale_benicia = lazy(() => import("./pages/digital-twin-benicia"));
const DtScale_channelview = lazy(() => import("./pages/digital-twin-channelview"));
const DtScale_colorado_springs = lazy(() => import("./pages/digital-twin-colorado-springs"));
const DtScale_deer_park = lazy(() => import("./pages/digital-twin-deer-park"));
const DtScale_el_segundo = lazy(() => import("./pages/digital-twin-el-segundo"));
const DtScale_galveston = lazy(() => import("./pages/digital-twin-galveston"));
const DtScale_illinois = lazy(() => import("./pages/digital-twin-illinois"));
const DtScale_linden_nj = lazy(() => import("./pages/digital-twin-linden-nj"));
const DtScale_marcus_hook = lazy(() => import("./pages/digital-twin-marcus-hook"));
const DtScale_monaca = lazy(() => import("./pages/digital-twin-monaca"));
const DtScale_north_dakota = lazy(() => import("./pages/digital-twin-north-dakota"));
const DtScale_orlando = lazy(() => import("./pages/digital-twin-orlando"));
const DtScale_pearland = lazy(() => import("./pages/digital-twin-pearland"));
const DtScale_richmond_california = lazy(() => import("./pages/digital-twin-richmond-california"));
const DtScale_texas_city = lazy(() => import("./pages/digital-twin-texas-city"));
const DtScale_vernon = lazy(() => import("./pages/digital-twin-vernon"));
const DtScale_map_ta_phut = lazy(() => import("./pages/digital-twin-map-ta-phut"));
const DtScale_rayong = lazy(() => import("./pages/digital-twin-rayong"));
const DtScale_ulsan = lazy(() => import("./pages/digital-twin-ulsan"));
const DtScale_yeosu = lazy(() => import("./pages/digital-twin-yeosu"));
const DtScale_daesan = lazy(() => import("./pages/digital-twin-daesan"));
const DtScale_kawasaki = lazy(() => import("./pages/digital-twin-kawasaki"));
const DtScale_yokkaichi = lazy(() => import("./pages/digital-twin-yokkaichi"));
const DtScale_mailiao = lazy(() => import("./pages/digital-twin-mailiao"));
const DtScale_karachi = lazy(() => import("./pages/digital-twin-karachi"));
const DtScale_colombo = lazy(() => import("./pages/digital-twin-colombo"));
const DtScale_antwerp = lazy(() => import("./pages/digital-twin-antwerp"));
const DtScale_wilhelmshaven = lazy(() => import("./pages/digital-twin-wilhelmshaven"));
const DtScale_ludwigshafen = lazy(() => import("./pages/digital-twin-ludwigshafen"));
const DtScale_leuna = lazy(() => import("./pages/digital-twin-leuna"));
const DtScale_tarragona = lazy(() => import("./pages/digital-twin-tarragona"));
const DtScale_sines = lazy(() => import("./pages/digital-twin-sines"));
const DtScale_porvoo = lazy(() => import("./pages/digital-twin-porvoo"));
const DtScale_gdansk = lazy(() => import("./pages/digital-twin-gdansk"));
const DtScale_schwechat = lazy(() => import("./pages/digital-twin-schwechat"));
const DtScale_le_havre = lazy(() => import("./pages/digital-twin-le-havre"));
const DtScale_jazan = lazy(() => import("./pages/digital-twin-jazan"));
const DtScale_rabigh = lazy(() => import("./pages/digital-twin-rabigh"));
const DtScale_sitra = lazy(() => import("./pages/digital-twin-sitra"));
const DtScale_skikda = lazy(() => import("./pages/digital-twin-skikda"));
const DtScale_arzew = lazy(() => import("./pages/digital-twin-arzew"));
const DtScale_mohammedia = lazy(() => import("./pages/digital-twin-mohammedia"));
const DtScale_mangalore = lazy(() => import("./pages/digital-twin-mangalore"));
const DtScale_paradip = lazy(() => import("./pages/digital-twin-paradip"));
const DtScale_panipat = lazy(() => import("./pages/digital-twin-panipat"));
const DtScale_dahej = lazy(() => import("./pages/digital-twin-dahej"));
const DtScale_cartagena = lazy(() => import("./pages/digital-twin-cartagena"));
const DtScale_talara = lazy(() => import("./pages/digital-twin-talara"));
const DtScale_esmeraldas = lazy(() => import("./pages/digital-twin-esmeraldas"));
const DtScale_tula = lazy(() => import("./pages/digital-twin-tula"));
const DtScale_salina_cruz = lazy(() => import("./pages/digital-twin-salina-cruz"));
const DtScale_mombasa = lazy(() => import("./pages/digital-twin-mombasa"));
const DtScale_pointe_noire = lazy(() => import("./pages/digital-twin-pointe-noire"));
const DtScale_whiting = lazy(() => import("./pages/digital-twin-whiting"));
const DtScale_garyville = lazy(() => import("./pages/digital-twin-garyville"));
const DtScale_toledo_ohio = lazy(() => import("./pages/digital-twin-toledo-ohio"));
const DigitalTwinAunz_adelaide = lazy(() => import("./pages/digital-twin-adelaide"));
const DigitalTwinAunz_geelong = lazy(() => import("./pages/digital-twin-geelong"));
const DigitalTwinAunz_kwinana = lazy(() => import("./pages/digital-twin-kwinana"));
const DigitalTwinAunz_port_hedland = lazy(() => import("./pages/digital-twin-port-hedland"));
const DigitalTwinAunz_mackay = lazy(() => import("./pages/digital-twin-mackay"));
const DigitalTwinAunz_wollongong = lazy(() => import("./pages/digital-twin-wollongong"));
const DigitalTwinAunz_new_plymouth = lazy(() => import("./pages/digital-twin-new-plymouth"));
const DigitalTwinAunz_whangarei = lazy(() => import("./pages/digital-twin-whangarei"));
const DigitalTwinAunz_tauranga = lazy(() => import("./pages/digital-twin-tauranga"));
const DigitalTwinAunz_saint_john = lazy(() => import("./pages/digital-twin-saint-john"));
const DigitalTwinAunz_regina = lazy(() => import("./pages/digital-twin-regina"));
const DigitalTwinAunz_saskatoon = lazy(() => import("./pages/digital-twin-saskatoon"));
const DigitalTwinAunz_nanticoke = lazy(() => import("./pages/digital-twin-nanticoke"));
const DigitalTwinAunz_fort_saskatchewan = lazy(() => import("./pages/digital-twin-fort-saskatchewan"));
const DigitalTwinAunz_hamilton_ontario = lazy(() => import("./pages/digital-twin-hamilton-ontario"));
const DigitalTwinAunz_lloydminster = lazy(() => import("./pages/digital-twin-lloydminster"));
const DigitalTwinAunz_sarnia = lazy(() => import("./pages/digital-twin-sarnia"));
const DigitalTwinAunz_whyalla = lazy(() => import("./pages/digital-twin-whyalla"));
const DigitalTwinDoha = lazy(() => import("./pages/digital-twin-doha"));
const DigitalTwinKuwait = lazy(() => import("./pages/digital-twin-kuwait"));
const DigitalTwinAberdeen = lazy(() => import("./pages/digital-twin-aberdeen"));
const DigitalTwinOslo = lazy(() => import("./pages/digital-twin-oslo"));
const DigitalTwinRotterdam = lazy(() => import("./pages/digital-twin-rotterdam"));
const DigitalTwinHyderabad = lazy(() => import("./pages/digital-twin-hyderabad"));
const DigitalTwinMuscat = lazy(() => import("./pages/digital-twin-muscat"));
const DigitalTwinKualaLumpur = lazy(() => import("./pages/digital-twin-kuala-lumpur"));
const DigitalTwinLagos = lazy(() => import("./pages/digital-twin-lagos"));
const DigitalTwinNewOrleans = lazy(() => import("./pages/digital-twin-new-orleans"));
const DigitalTwinDenver = lazy(() => import("./pages/digital-twin-denver"));
// Digital Twins — tier-2 expansion (April 2026)
const DigitalTwinManama = lazy(() => import("./pages/digital-twin-manama"));
const DigitalTwinOdessa = lazy(() => import("./pages/digital-twin-odessa"));
const DigitalTwinBergen = lazy(() => import("./pages/digital-twin-bergen"));
const DigitalTwinRasAlKhaimah = lazy(() => import("./pages/digital-twin-ras-al-khaimah"));
const DigitalTwinSohar = lazy(() => import("./pages/digital-twin-sohar"));
const DigitalTwinBasrah = lazy(() => import("./pages/digital-twin-basrah"));
const DigitalTwinPortHarcourt = lazy(() => import("./pages/digital-twin-port-harcourt"));
const DigitalTwinMidland = lazy(() => import("./pages/digital-twin-midland"));
const DigitalTwinAnchorage = lazy(() => import("./pages/digital-twin-anchorage"));
const DigitalTwinBakersfield = lazy(() => import("./pages/digital-twin-bakersfield"));
const DigitalTwinSharjah = lazy(() => import("./pages/digital-twin-sharjah"));
const DigitalTwinMelbourne = lazy(() => import("./pages/digital-twin-melbourne"));
const DigitalTwinJubail = lazy(() => import("./pages/digital-twin-jubail"));
const DigitalTwinYanbu = lazy(() => import("./pages/digital-twin-yanbu"));
const DigitalTwinEdmonton = lazy(() => import("./pages/digital-twin-edmonton"));
const DigitalTwinChennai = lazy(() => import("./pages/digital-twin-chennai"));
// Digital Twins — tier-3 expansion (US/CA/EU/AU/NZ, April 2026)
const DigitalTwinTulsa = lazy(() => import("./pages/digital-twin-tulsa"));
const DigitalTwinBeaumont = lazy(() => import("./pages/digital-twin-beaumont"));
const DigitalTwinMobile = lazy(() => import("./pages/digital-twin-mobile"));
const DigitalTwinStLouis = lazy(() => import("./pages/digital-twin-st-louis"));
const DigitalTwinCleveland = lazy(() => import("./pages/digital-twin-cleveland"));
const DigitalTwinCincinnati = lazy(() => import("./pages/digital-twin-cincinnati"));
const DigitalTwinNashville = lazy(() => import("./pages/digital-twin-nashville"));
const DigitalTwinLouisville = lazy(() => import("./pages/digital-twin-louisville"));
const DigitalTwinKansasCity = lazy(() => import("./pages/digital-twin-kansas-city"));
const DigitalTwinMinneapolis = lazy(() => import("./pages/digital-twin-minneapolis"));
const DigitalTwinMilwaukee = lazy(() => import("./pages/digital-twin-milwaukee"));
const DigitalTwinCharlotte = lazy(() => import("./pages/digital-twin-charlotte"));
const DigitalTwinToronto = lazy(() => import("./pages/digital-twin-toronto"));
const DigitalTwinVancouver = lazy(() => import("./pages/digital-twin-vancouver"));
const DigitalTwinMontreal = lazy(() => import("./pages/digital-twin-montreal"));
const DigitalTwinFortMcMurray = lazy(() => import("./pages/digital-twin-fort-mcmurray"));
const DigitalTwinHalifax = lazy(() => import("./pages/digital-twin-halifax"));
const DigitalTwinGlasgow = lazy(() => import("./pages/digital-twin-glasgow"));
const DigitalTwinParis = lazy(() => import("./pages/digital-twin-paris"));
const DigitalTwinMadrid = lazy(() => import("./pages/digital-twin-madrid"));
const DigitalTwinGenoa = lazy(() => import("./pages/digital-twin-genoa"));
const DigitalTwinPiraeus = lazy(() => import("./pages/digital-twin-piraeus"));
const DigitalTwinPlymouth = lazy(() => import("./pages/digital-twin-plymouth"));
const DigitalTwinNewcastle = lazy(() => import("./pages/digital-twin-newcastle"));
const DigitalTwinSydney = lazy(() => import("./pages/digital-twin-sydney"));
const DigitalTwinKarratha = lazy(() => import("./pages/digital-twin-karratha"));
const DigitalTwinGladstone = lazy(() => import("./pages/digital-twin-gladstone"));
const DigitalTwinDarwin = lazy(() => import("./pages/digital-twin-darwin"));
const DigitalTwinAuckland = lazy(() => import("./pages/digital-twin-auckland"));
const DigitalTwinWellington = lazy(() => import("./pages/digital-twin-wellington"));
const DigitalTwinChristchurch = lazy(() => import("./pages/digital-twin-christchurch"));
// Digital Twins — Tier A expansion (May 2026)
const DigitalTwinAtlanta = lazy(() => import("./pages/digital-twin-atlanta"));
const DigitalTwinAustin = lazy(() => import("./pages/digital-twin-austin"));
const DigitalTwinBahrainCountry = lazy(() => import("./pages/digital-twin-bahrain"));
const DigitalTwinBatonRouge = lazy(() => import("./pages/digital-twin-baton-rouge"));
const DigitalTwinBrazilCountry = lazy(() => import("./pages/digital-twin-brazil"));
const DigitalTwinCorpusChristi = lazy(() => import("./pages/digital-twin-corpus-christi"));
const DigitalTwinDallas = lazy(() => import("./pages/digital-twin-dallas"));
const DigitalTwinDammam = lazy(() => import("./pages/digital-twin-dammam"));
const DigitalTwinDelhi = lazy(() => import("./pages/digital-twin-delhi"));
const DigitalTwinFortWorth = lazy(() => import("./pages/digital-twin-fort-worth"));
const DigitalTwinIndiaCountry = lazy(() => import("./pages/digital-twin-india"));
const DigitalTwinIndonesiaCountry = lazy(() => import("./pages/digital-twin-indonesia"));
const DigitalTwinJakarta = lazy(() => import("./pages/digital-twin-jakarta"));
const DigitalTwinJamnagar = lazy(() => import("./pages/digital-twin-jamnagar"));
const DigitalTwinKochi = lazy(() => import("./pages/digital-twin-kochi"));
const DigitalTwinKolkata = lazy(() => import("./pages/digital-twin-kolkata"));
const DigitalTwinLakeCharles = lazy(() => import("./pages/digital-twin-lake-charles"));
const DigitalTwinLosAngeles = lazy(() => import("./pages/digital-twin-los-angeles"));
const DigitalTwinMalaysiaCountry = lazy(() => import("./pages/digital-twin-malaysia"));
const DigitalTwinManila = lazy(() => import("./pages/digital-twin-manila"));
const DigitalTwinMexicoCity = lazy(() => import("./pages/digital-twin-mexico-city"));
const DigitalTwinNewYork = lazy(() => import("./pages/digital-twin-new-york"));
const DigitalTwinNorwayCountry = lazy(() => import("./pages/digital-twin-norway"));
const DigitalTwinOklahomaCity = lazy(() => import("./pages/digital-twin-oklahoma-city"));
const DigitalTwinOmanCountry = lazy(() => import("./pages/digital-twin-oman"));
const DigitalTwinPhiladelphia = lazy(() => import("./pages/digital-twin-philadelphia"));
const DigitalTwinPittsburgh = lazy(() => import("./pages/digital-twin-pittsburgh"));
const DigitalTwinPortArthur = lazy(() => import("./pages/digital-twin-port-arthur"));
const DigitalTwinQatarCountry = lazy(() => import("./pages/digital-twin-qatar"));
const DigitalTwinSaoPaulo = lazy(() => import("./pages/digital-twin-sao-paulo"));
const DigitalTwinSanAntonio = lazy(() => import("./pages/digital-twin-san-antonio"));
const DigitalTwinSanFrancisco = lazy(() => import("./pages/digital-twin-san-francisco"));
const DigitalTwinSeattle = lazy(() => import("./pages/digital-twin-seattle"));
const DigitalTwinShanghai = lazy(() => import("./pages/digital-twin-shanghai"));
const DigitalTwinSouthKoreaCountry = lazy(() => import("./pages/digital-twin-south-korea"));
const DigitalTwinStavanger = lazy(() => import("./pages/digital-twin-stavanger"));
const DigitalTwinTaipei = lazy(() => import("./pages/digital-twin-taipei"));
const DigitalTwinThailandCountry = lazy(() => import("./pages/digital-twin-thailand"));
const DigitalTwinTrinidadCountry = lazy(() => import("./pages/digital-twin-trinidad"));
const DigitalTwinUkCountry = lazy(() => import("./pages/digital-twin-uk"));
const DigitalTwinUsaCountry = lazy(() => import("./pages/digital-twin-usa"));
const DigitalTwinVizag = lazy(() => import("./pages/digital-twin-vizag"));
const DigitalTwinJapanCountry = lazy(() => import("./pages/digital-twin-japan"));
const DigitalTwinItalyCountry = lazy(() => import("./pages/digital-twin-italy"));
const DigitalTwinSpainCountry = lazy(() => import("./pages/digital-twin-spain"));
const DigitalTwinGermanyCountry = lazy(() => import("./pages/digital-twin-germany"));
const DigitalTwinFranceCountry = lazy(() => import("./pages/digital-twin-france"));
const DigitalTwinNetherlandsCountry = lazy(() => import("./pages/digital-twin-netherlands"));
const DigitalTwinEgyptCountry = lazy(() => import("./pages/digital-twin-egypt"));
const DigitalTwinNigeriaCountry = lazy(() => import("./pages/digital-twin-nigeria"));
// Digital Twins — Tier B expansion (May 2026)
const DigitalTwinAhmedabad = lazy(() => import("./pages/digital-twin-ahmedabad"));
const DigitalTwinAlgeriaCountry = lazy(() => import("./pages/digital-twin-algeria"));
const DigitalTwinAngolaCountry = lazy(() => import("./pages/digital-twin-angola"));
const DigitalTwinArgentinaCountry = lazy(() => import("./pages/digital-twin-argentina"));
const DigitalTwinAustraliaCountry = lazy(() => import("./pages/digital-twin-australia"));
const DigitalTwinBangalore = lazy(() => import("./pages/digital-twin-bangalore"));
const DigitalTwinBangkok = lazy(() => import("./pages/digital-twin-bangkok"));
const DigitalTwinBeijing = lazy(() => import("./pages/digital-twin-beijing"));
const DigitalTwinBelgiumCountry = lazy(() => import("./pages/digital-twin-belgium"));
const DigitalTwinBogota = lazy(() => import("./pages/digital-twin-bogota"));
const DigitalTwinBrisbane = lazy(() => import("./pages/digital-twin-brisbane"));
const DigitalTwinBuenosAires = lazy(() => import("./pages/digital-twin-buenos-aires"));
const DigitalTwinCapeTown = lazy(() => import("./pages/digital-twin-cape-town"));
const DigitalTwinCasablanca = lazy(() => import("./pages/digital-twin-casablanca"));
const DigitalTwinChicago = lazy(() => import("./pages/digital-twin-chicago"));
const DigitalTwinColombiaCountry = lazy(() => import("./pages/digital-twin-colombia"));
const DigitalTwinHoChiMinh = lazy(() => import("./pages/digital-twin-ho-chi-minh"));
const DigitalTwinHongKongCountry = lazy(() => import("./pages/digital-twin-hong-kong"));
const DigitalTwinJohannesburg = lazy(() => import("./pages/digital-twin-johannesburg"));
const DigitalTwinLima = lazy(() => import("./pages/digital-twin-lima"));
const DigitalTwinNewZealandCountry = lazy(() => import("./pages/digital-twin-new-zealand"));
const DigitalTwinPhilippinesCountry = lazy(() => import("./pages/digital-twin-philippines"));
const DigitalTwinRaleigh = lazy(() => import("./pages/digital-twin-raleigh"));
const DigitalTwinRioDeJaneiro = lazy(() => import("./pages/digital-twin-rio-de-janeiro"));
const DigitalTwinSacramento = lazy(() => import("./pages/digital-twin-sacramento"));
const DigitalTwinSantiago = lazy(() => import("./pages/digital-twin-santiago"));
const DigitalTwinSavannah = lazy(() => import("./pages/digital-twin-savannah"));
const DigitalTwinScotlandCountry = lazy(() => import("./pages/digital-twin-scotland"));
const DigitalTwinShenzhen = lazy(() => import("./pages/digital-twin-shenzhen"));
const DigitalTwinSouthAfricaCountry = lazy(() => import("./pages/digital-twin-south-africa"));
const DigitalTwinVietnamCountry = lazy(() => import("./pages/digital-twin-vietnam"));
const DigitalTwinTaiwanCountry = lazy(() => import("./pages/digital-twin-taiwan"));
// === DT day-1 expansion 2026-05-24 — city pages ===
const DigitalTwinRiyadh = lazy(() => import("./pages/digital-twin-riyadh"));
const DigitalTwinPune = lazy(() => import("./pages/digital-twin-pune"));
const DigitalTwinVadodara = lazy(() => import("./pages/digital-twin-vadodara"));
const DigitalTwinSurat = lazy(() => import("./pages/digital-twin-surat"));
const DigitalTwinRasTanura = lazy(() => import("./pages/digital-twin-ras-tanura"));
const DigitalTwinRuwais = lazy(() => import("./pages/digital-twin-ruwais"));
const DigitalTwinJebelAli = lazy(() => import("./pages/digital-twin-jebel-ali"));
const DigitalTwinPengerang = lazy(() => import("./pages/digital-twin-pengerang"));
// === END DT day-1 expansion 2026-05-24 — city pages ===
// Resource Pages
const ResourcesDownloads = lazy(() => import("./pages/resources-downloads"));
const PressMedia = lazy(() => import("./pages/press-media"));
// ERP Location Pages
const NDTErpHouston = lazy(() => import("./pages/ndt-erp-houston"));
// === ERP US push 2026-08-06 ===
const NDTErpBirmingham = lazy(() => import("./pages/ndt-erp-birmingham"));
const NDTErpPortland = lazy(() => import("./pages/ndt-erp-portland"));
const NDTErpNewark = lazy(() => import("./pages/ndt-erp-newark"));
const NDTErpBillings = lazy(() => import("./pages/ndt-erp-billings"));
const NDTErpCasper = lazy(() => import("./pages/ndt-erp-casper"));
const NDTErpWilliston = lazy(() => import("./pages/ndt-erp-williston"));
// === ERP North America cities 2026-11-06 (owner) ===
const NDTErpNa_baltimore = lazy(() => import("./pages/ndt-erp-baltimore"));
const NDTErpNa_indianapolis = lazy(() => import("./pages/ndt-erp-indianapolis"));
const NDTErpNa_oak_ridge = lazy(() => import("./pages/ndt-erp-oak-ridge"));
const NDTErpNa_richland = lazy(() => import("./pages/ndt-erp-richland"));
const NDTErpNa_san_diego = lazy(() => import("./pages/ndt-erp-san-diego"));
const NDTErpNa_augusta = lazy(() => import("./pages/ndt-erp-augusta"));
const NDTErpNa_peoria = lazy(() => import("./pages/ndt-erp-peoria"));
const NDTErpNa_memphis = lazy(() => import("./pages/ndt-erp-memphis"));
const NDTErpNa_kitimat = lazy(() => import("./pages/ndt-erp-kitimat"));
const NDTErpNa_kincardine = lazy(() => import("./pages/ndt-erp-kincardine"));
const NDTErpNa_sudbury = lazy(() => import("./pages/ndt-erp-sudbury"));
const NDTErpNa_winnipeg = lazy(() => import("./pages/ndt-erp-winnipeg"));
const NDTErpNa_st_johns = lazy(() => import("./pages/ndt-erp-st-johns"));
const NDTErpNa_monterrey = lazy(() => import("./pages/ndt-erp-monterrey"));
const NDTErpSaltLakeCity = lazy(() => import("./pages/ndt-erp-salt-lake-city"));
const NDTErpFreeport = lazy(() => import("./pages/ndt-erp-freeport"));
const NDTErpGary = lazy(() => import("./pages/ndt-erp-gary"));
const NDTErpTampa = lazy(() => import("./pages/ndt-erp-tampa"));
const NDTErpJacksonville = lazy(() => import("./pages/ndt-erp-jacksonville"));

const NDTErpDubai = lazy(() => import("./pages/ndt-erp-dubai"));
const NDTErpAbuDhabi = lazy(() => import("./pages/ndt-erp-abu-dhabi"));
const NDTErpSaudiArabia = lazy(() => import("./pages/ndt-erp-saudi-arabia"));
const NDTErpCalgary = lazy(() => import("./pages/ndt-erp-calgary"));
const NDTErpSingapore = lazy(() => import("./pages/ndt-erp-singapore"));
const NDTErpMumbai = lazy(() => import("./pages/ndt-erp-mumbai"));
const NDTErpLondon = lazy(() => import("./pages/ndt-erp-london"));
const NDTErpPerth = lazy(() => import("./pages/ndt-erp-perth"));
const ErpScale_map_ta_phut = lazy(() => import("./pages/ndt-erp-map-ta-phut"));
const ErpScale_rayong = lazy(() => import("./pages/ndt-erp-rayong"));
const ErpScale_ulsan = lazy(() => import("./pages/ndt-erp-ulsan"));
const ErpScale_yeosu = lazy(() => import("./pages/ndt-erp-yeosu"));
const ErpScale_daesan = lazy(() => import("./pages/ndt-erp-daesan"));
const ErpScale_kawasaki = lazy(() => import("./pages/ndt-erp-kawasaki"));
const ErpScale_yokkaichi = lazy(() => import("./pages/ndt-erp-yokkaichi"));
const ErpScale_mailiao = lazy(() => import("./pages/ndt-erp-mailiao"));
const ErpScale_karachi = lazy(() => import("./pages/ndt-erp-karachi"));
const ErpScale_colombo = lazy(() => import("./pages/ndt-erp-colombo"));
const ErpScale_antwerp = lazy(() => import("./pages/ndt-erp-antwerp"));
const ErpScale_wilhelmshaven = lazy(() => import("./pages/ndt-erp-wilhelmshaven"));
const ErpScale_ludwigshafen = lazy(() => import("./pages/ndt-erp-ludwigshafen"));
const ErpScale_leuna = lazy(() => import("./pages/ndt-erp-leuna"));
const ErpScale_tarragona = lazy(() => import("./pages/ndt-erp-tarragona"));
const ErpScale_sines = lazy(() => import("./pages/ndt-erp-sines"));
const ErpScale_porvoo = lazy(() => import("./pages/ndt-erp-porvoo"));
const ErpScale_gdansk = lazy(() => import("./pages/ndt-erp-gdansk"));
const ErpScale_schwechat = lazy(() => import("./pages/ndt-erp-schwechat"));
const ErpScale_le_havre = lazy(() => import("./pages/ndt-erp-le-havre"));
const ErpScale_jazan = lazy(() => import("./pages/ndt-erp-jazan"));
const ErpScale_rabigh = lazy(() => import("./pages/ndt-erp-rabigh"));
const ErpScale_sitra = lazy(() => import("./pages/ndt-erp-sitra"));
const ErpScale_skikda = lazy(() => import("./pages/ndt-erp-skikda"));
const ErpScale_arzew = lazy(() => import("./pages/ndt-erp-arzew"));
const ErpScale_mohammedia = lazy(() => import("./pages/ndt-erp-mohammedia"));
const ErpScale_mangalore = lazy(() => import("./pages/ndt-erp-mangalore"));
const ErpScale_paradip = lazy(() => import("./pages/ndt-erp-paradip"));
const ErpScale_panipat = lazy(() => import("./pages/ndt-erp-panipat"));
const ErpScale_dahej = lazy(() => import("./pages/ndt-erp-dahej"));
const ErpScale_cartagena = lazy(() => import("./pages/ndt-erp-cartagena"));
const ErpScale_talara = lazy(() => import("./pages/ndt-erp-talara"));
const ErpScale_esmeraldas = lazy(() => import("./pages/ndt-erp-esmeraldas"));
const ErpScale_tula = lazy(() => import("./pages/ndt-erp-tula"));
const ErpScale_salina_cruz = lazy(() => import("./pages/ndt-erp-salina-cruz"));
const ErpScale_mombasa = lazy(() => import("./pages/ndt-erp-mombasa"));
const ErpScale_pointe_noire = lazy(() => import("./pages/ndt-erp-pointe-noire"));
const ErpScale_whiting = lazy(() => import("./pages/ndt-erp-whiting"));
const ErpScale_garyville = lazy(() => import("./pages/ndt-erp-garyville"));
const ErpScale_toledo_ohio = lazy(() => import("./pages/ndt-erp-toledo-ohio"));
const NDTErpAunz_adelaide = lazy(() => import("./pages/ndt-erp-adelaide"));
const NDTErpAunz_geelong = lazy(() => import("./pages/ndt-erp-geelong"));
const NDTErpAunz_kwinana = lazy(() => import("./pages/ndt-erp-kwinana"));
const NDTErpAunz_mackay = lazy(() => import("./pages/ndt-erp-mackay"));
const NDTErpAunz_wollongong = lazy(() => import("./pages/ndt-erp-wollongong"));
const NDTErpAunz_new_plymouth = lazy(() => import("./pages/ndt-erp-new-plymouth"));
const NDTErpAunz_whangarei = lazy(() => import("./pages/ndt-erp-whangarei"));
const NDTErpAunz_tauranga = lazy(() => import("./pages/ndt-erp-tauranga"));
const NDTErpAunz_saint_john = lazy(() => import("./pages/ndt-erp-saint-john"));
const NDTErpAunz_regina = lazy(() => import("./pages/ndt-erp-regina"));
const NDTErpAunz_saskatoon = lazy(() => import("./pages/ndt-erp-saskatoon"));
const NDTErpAunz_nanticoke = lazy(() => import("./pages/ndt-erp-nanticoke"));
const NDTErpDoha = lazy(() => import("./pages/ndt-erp-doha"));
const NDTErpKuwait = lazy(() => import("./pages/ndt-erp-kuwait"));
const NDTErpMuscat = lazy(() => import("./pages/ndt-erp-muscat"));
const NDTErpHyderabad = lazy(() => import("./pages/ndt-erp-hyderabad"));
const NDTErpChennai = lazy(() => import("./pages/ndt-erp-chennai"));
const NDTErpKualaLumpur = lazy(() => import("./pages/ndt-erp-kuala-lumpur"));
const NDTErpLagos = lazy(() => import("./pages/ndt-erp-lagos"));
const NDTErpNewOrleans = lazy(() => import("./pages/ndt-erp-new-orleans"));
const NDTErpDenver = lazy(() => import("./pages/ndt-erp-denver"));
const NDTErpAberdeen = lazy(() => import("./pages/ndt-erp-aberdeen"));
const NDTErpOslo = lazy(() => import("./pages/ndt-erp-oslo"));
// ERP — tier-2 expansion (April 2026)
const NDTErpManama = lazy(() => import("./pages/ndt-erp-manama"));
const NDTErpOdessa = lazy(() => import("./pages/ndt-erp-odessa"));
const NDTErpBergen = lazy(() => import("./pages/ndt-erp-bergen"));
const NDTErpRasAlKhaimah = lazy(() => import("./pages/ndt-erp-ras-al-khaimah"));
const NDTErpSohar = lazy(() => import("./pages/ndt-erp-sohar"));
const NDTErpBasrah = lazy(() => import("./pages/ndt-erp-basrah"));
const NDTErpPortHarcourt = lazy(() => import("./pages/ndt-erp-port-harcourt"));
const NDTErpMidland = lazy(() => import("./pages/ndt-erp-midland"));
const NDTErpAnchorage = lazy(() => import("./pages/ndt-erp-anchorage"));
const NDTErpBakersfield = lazy(() => import("./pages/ndt-erp-bakersfield"));
const NDTErpSharjah = lazy(() => import("./pages/ndt-erp-sharjah"));
const NDTErpMelbourne = lazy(() => import("./pages/ndt-erp-melbourne"));
const NDTErpJubail = lazy(() => import("./pages/ndt-erp-jubail"));
const NDTErpYanbu = lazy(() => import("./pages/ndt-erp-yanbu"));
const NDTErpEdmonton = lazy(() => import("./pages/ndt-erp-edmonton"));
const NDTErpRotterdam = lazy(() => import("./pages/ndt-erp-rotterdam"));
// ERP — tier-3 expansion (April 2026)
const NDTErpTulsa = lazy(() => import("./pages/ndt-erp-tulsa"));
const NDTErpBeaumont = lazy(() => import("./pages/ndt-erp-beaumont"));
const NDTErpMobile = lazy(() => import("./pages/ndt-erp-mobile"));
const NDTErpStLouis = lazy(() => import("./pages/ndt-erp-st-louis"));
const NDTErpCleveland = lazy(() => import("./pages/ndt-erp-cleveland"));
const NDTErpCincinnati = lazy(() => import("./pages/ndt-erp-cincinnati"));
const NDTErpNashville = lazy(() => import("./pages/ndt-erp-nashville"));
const NDTErpLouisville = lazy(() => import("./pages/ndt-erp-louisville"));
const NDTErpKansasCity = lazy(() => import("./pages/ndt-erp-kansas-city"));
const NDTErpMinneapolis = lazy(() => import("./pages/ndt-erp-minneapolis"));
const NDTErpMilwaukee = lazy(() => import("./pages/ndt-erp-milwaukee"));
const NDTErpCharlotte = lazy(() => import("./pages/ndt-erp-charlotte"));
const NDTErpToronto = lazy(() => import("./pages/ndt-erp-toronto"));
const NDTErpVancouver = lazy(() => import("./pages/ndt-erp-vancouver"));
const NDTErpMontreal = lazy(() => import("./pages/ndt-erp-montreal"));
const NDTErpFortMcMurray = lazy(() => import("./pages/ndt-erp-fort-mcmurray"));
const NDTErpHalifax = lazy(() => import("./pages/ndt-erp-halifax"));
const NDTErpGlasgow = lazy(() => import("./pages/ndt-erp-glasgow"));
const NDTErpParis = lazy(() => import("./pages/ndt-erp-paris"));
const NDTErpMadrid = lazy(() => import("./pages/ndt-erp-madrid"));
const NDTErpGenoa = lazy(() => import("./pages/ndt-erp-genoa"));
const NDTErpPiraeus = lazy(() => import("./pages/ndt-erp-piraeus"));
const NDTErpPlymouth = lazy(() => import("./pages/ndt-erp-plymouth"));
const NDTErpNewcastle = lazy(() => import("./pages/ndt-erp-newcastle"));
const NDTErpSydney = lazy(() => import("./pages/ndt-erp-sydney"));
const NDTErpKarratha = lazy(() => import("./pages/ndt-erp-karratha"));
const NDTErpGladstone = lazy(() => import("./pages/ndt-erp-gladstone"));
const NDTErpDarwin = lazy(() => import("./pages/ndt-erp-darwin"));
const NDTErpAuckland = lazy(() => import("./pages/ndt-erp-auckland"));
const NDTErpWellington = lazy(() => import("./pages/ndt-erp-wellington"));
const NDTErpChristchurch = lazy(() => import("./pages/ndt-erp-christchurch"));
// === erp expansion 2026-08-07 ===
const NDTErpBusan = lazy(() => import("./pages/ndt-erp-busan"));
const NDTErpDalian = lazy(() => import("./pages/ndt-erp-dalian"));
const NDTErpBatam = lazy(() => import("./pages/ndt-erp-batam"));
const NDTErpPointLisas = lazy(() => import("./pages/ndt-erp-point-lisas"));
const NDTErpAntofagasta = lazy(() => import("./pages/ndt-erp-antofagasta"));
const NDTErpNashik = lazy(() => import("./pages/ndt-erp-nashik"));
const NDTErpStavanger = lazy(() => import("./pages/ndt-erp-stavanger"));
// Reporting — tier-3 expansion (April 2026)
const NDTReportingTulsa = lazy(() => import("./pages/ndt-reporting-tulsa"));
const NDTReportingBeaumont = lazy(() => import("./pages/ndt-reporting-beaumont"));
const NDTReportingMobile = lazy(() => import("./pages/ndt-reporting-mobile"));
const NDTReportingStLouis = lazy(() => import("./pages/ndt-reporting-st-louis"));
const NDTReportingCleveland = lazy(() => import("./pages/ndt-reporting-cleveland"));
const NDTReportingCincinnati = lazy(() => import("./pages/ndt-reporting-cincinnati"));
const NDTReportingNashville = lazy(() => import("./pages/ndt-reporting-nashville"));
const NDTReportingLouisville = lazy(() => import("./pages/ndt-reporting-louisville"));
const NDTReportingKansasCity = lazy(() => import("./pages/ndt-reporting-kansas-city"));
const NDTReportingMinneapolis = lazy(() => import("./pages/ndt-reporting-minneapolis"));
const NDTReportingMilwaukee = lazy(() => import("./pages/ndt-reporting-milwaukee"));
const NDTReportingCharlotte = lazy(() => import("./pages/ndt-reporting-charlotte"));
const NDTReportingToronto = lazy(() => import("./pages/ndt-reporting-toronto"));
const NDTReportingVancouver = lazy(() => import("./pages/ndt-reporting-vancouver"));
const NDTReportingMontreal = lazy(() => import("./pages/ndt-reporting-montreal"));
const NDTReportingFortMcMurray = lazy(() => import("./pages/ndt-reporting-fort-mcmurray"));
const NDTReportingHalifax = lazy(() => import("./pages/ndt-reporting-halifax"));
const NDTReportingGlasgow = lazy(() => import("./pages/ndt-reporting-glasgow"));
const NDTReportingParis = lazy(() => import("./pages/ndt-reporting-paris"));
const NDTReportingMadrid = lazy(() => import("./pages/ndt-reporting-madrid"));
const NDTReportingGenoa = lazy(() => import("./pages/ndt-reporting-genoa"));
const NDTReportingPiraeus = lazy(() => import("./pages/ndt-reporting-piraeus"));
const NDTReportingPlymouth = lazy(() => import("./pages/ndt-reporting-plymouth"));
const NDTReportingNewcastle = lazy(() => import("./pages/ndt-reporting-newcastle"));
const NDTReportingSydney = lazy(() => import("./pages/ndt-reporting-sydney"));
const NDTReportingKarratha = lazy(() => import("./pages/ndt-reporting-karratha"));
const NDTReportingGladstone = lazy(() => import("./pages/ndt-reporting-gladstone"));
const NDTReportingDarwin = lazy(() => import("./pages/ndt-reporting-darwin"));
const NDTReportingAuckland = lazy(() => import("./pages/ndt-reporting-auckland"));
const NDTReportingWellington = lazy(() => import("./pages/ndt-reporting-wellington"));
const NDTReportingChristchurch = lazy(() => import("./pages/ndt-reporting-christchurch"));
// PART A: 120 US Method+Location Pages (20 cities × 6 methods)
const UltrasonicTestingNewYork = lazy(() => import("./pages/ultrasonic-testing-new-york"));
const RadiographicTestingNewYork = lazy(() => import("./pages/radiographic-testing-new-york"));
const MagneticParticleTestingNewYork = lazy(() => import("./pages/magnetic-particle-testing-new-york"));
const PenetrantTestingNewYork = lazy(() => import("./pages/penetrant-testing-new-york"));
const EddyCurrentTestingNewYork = lazy(() => import("./pages/eddy-current-testing-new-york"));
const VisualTestingNewYork = lazy(() => import("./pages/visual-testing-new-york"));
const UltrasonicTestingBoston = lazy(() => import("./pages/ultrasonic-testing-boston"));
const RadiographicTestingBoston = lazy(() => import("./pages/radiographic-testing-boston"));
const MagneticParticleTestingBoston = lazy(() => import("./pages/magnetic-particle-testing-boston"));
const PenetrantTestingBoston = lazy(() => import("./pages/penetrant-testing-boston"));
const EddyCurrentTestingBoston = lazy(() => import("./pages/eddy-current-testing-boston"));
const VisualTestingBoston = lazy(() => import("./pages/visual-testing-boston"));
const UltrasonicTestingAtlanta = lazy(() => import("./pages/ultrasonic-testing-atlanta"));
const RadiographicTestingAtlanta = lazy(() => import("./pages/radiographic-testing-atlanta"));
const MagneticParticleTestingAtlanta = lazy(() => import("./pages/magnetic-particle-testing-atlanta"));
const PenetrantTestingAtlanta = lazy(() => import("./pages/penetrant-testing-atlanta"));
const EddyCurrentTestingAtlanta = lazy(() => import("./pages/eddy-current-testing-atlanta"));
const VisualTestingAtlanta = lazy(() => import("./pages/visual-testing-atlanta"));
const UltrasonicTestingMiami = lazy(() => import("./pages/ultrasonic-testing-miami"));
const RadiographicTestingMiami = lazy(() => import("./pages/radiographic-testing-miami"));
const MagneticParticleTestingMiami = lazy(() => import("./pages/magnetic-particle-testing-miami"));
const PenetrantTestingMiami = lazy(() => import("./pages/penetrant-testing-miami"));
const EddyCurrentTestingMiami = lazy(() => import("./pages/eddy-current-testing-miami"));
const VisualTestingMiami = lazy(() => import("./pages/visual-testing-miami"));
const UltrasonicTestingWashingtonDc = lazy(() => import("./pages/ultrasonic-testing-washington-dc"));
const RadiographicTestingWashingtonDc = lazy(() => import("./pages/radiographic-testing-washington-dc"));
const MagneticParticleTestingWashingtonDc = lazy(() => import("./pages/magnetic-particle-testing-washington-dc"));
const PenetrantTestingWashingtonDc = lazy(() => import("./pages/penetrant-testing-washington-dc"));
const EddyCurrentTestingWashingtonDc = lazy(() => import("./pages/eddy-current-testing-washington-dc"));
const VisualTestingWashingtonDc = lazy(() => import("./pages/visual-testing-washington-dc"));
const UltrasonicTestingNashville = lazy(() => import("./pages/ultrasonic-testing-nashville"));
const RadiographicTestingNashville = lazy(() => import("./pages/radiographic-testing-nashville"));
const MagneticParticleTestingNashville = lazy(() => import("./pages/magnetic-particle-testing-nashville"));
const PenetrantTestingNashville = lazy(() => import("./pages/penetrant-testing-nashville"));
const EddyCurrentTestingNashville = lazy(() => import("./pages/eddy-current-testing-nashville"));
const VisualTestingNashville = lazy(() => import("./pages/visual-testing-nashville"));
const UltrasonicTestingMinneapolis = lazy(() => import("./pages/ultrasonic-testing-minneapolis"));
const RadiographicTestingMinneapolis = lazy(() => import("./pages/radiographic-testing-minneapolis"));
const MagneticParticleTestingMinneapolis = lazy(() => import("./pages/magnetic-particle-testing-minneapolis"));
const PenetrantTestingMinneapolis = lazy(() => import("./pages/penetrant-testing-minneapolis"));
const EddyCurrentTestingMinneapolis = lazy(() => import("./pages/eddy-current-testing-minneapolis"));
const VisualTestingMinneapolis = lazy(() => import("./pages/visual-testing-minneapolis"));
const UltrasonicTestingCleveland = lazy(() => import("./pages/ultrasonic-testing-cleveland"));
const RadiographicTestingCleveland = lazy(() => import("./pages/radiographic-testing-cleveland"));
const MagneticParticleTestingCleveland = lazy(() => import("./pages/magnetic-particle-testing-cleveland"));
const PenetrantTestingCleveland = lazy(() => import("./pages/penetrant-testing-cleveland"));
const EddyCurrentTestingCleveland = lazy(() => import("./pages/eddy-current-testing-cleveland"));
const VisualTestingCleveland = lazy(() => import("./pages/visual-testing-cleveland"));
const UltrasonicTestingBaltimore = lazy(() => import("./pages/ultrasonic-testing-baltimore"));
const RadiographicTestingBaltimore = lazy(() => import("./pages/radiographic-testing-baltimore"));
const MagneticParticleTestingBaltimore = lazy(() => import("./pages/magnetic-particle-testing-baltimore"));
const PenetrantTestingBaltimore = lazy(() => import("./pages/penetrant-testing-baltimore"));
const EddyCurrentTestingBaltimore = lazy(() => import("./pages/eddy-current-testing-baltimore"));
const VisualTestingBaltimore = lazy(() => import("./pages/visual-testing-baltimore"));
const UltrasonicTestingTampa = lazy(() => import("./pages/ultrasonic-testing-tampa"));
const RadiographicTestingTampa = lazy(() => import("./pages/radiographic-testing-tampa"));
const MagneticParticleTestingTampa = lazy(() => import("./pages/magnetic-particle-testing-tampa"));
const PenetrantTestingTampa = lazy(() => import("./pages/penetrant-testing-tampa"));
const EddyCurrentTestingTampa = lazy(() => import("./pages/eddy-current-testing-tampa"));
const VisualTestingTampa = lazy(() => import("./pages/visual-testing-tampa"));
const UltrasonicTestingCharlotte = lazy(() => import("./pages/ultrasonic-testing-charlotte"));
const RadiographicTestingCharlotte = lazy(() => import("./pages/radiographic-testing-charlotte"));
const MagneticParticleTestingCharlotte = lazy(() => import("./pages/magnetic-particle-testing-charlotte"));
const PenetrantTestingCharlotte = lazy(() => import("./pages/penetrant-testing-charlotte"));
const EddyCurrentTestingCharlotte = lazy(() => import("./pages/eddy-current-testing-charlotte"));
const VisualTestingCharlotte = lazy(() => import("./pages/visual-testing-charlotte"));
const UltrasonicTestingIndianapolis = lazy(() => import("./pages/ultrasonic-testing-indianapolis"));
const RadiographicTestingIndianapolis = lazy(() => import("./pages/radiographic-testing-indianapolis"));
const MagneticParticleTestingIndianapolis = lazy(() => import("./pages/magnetic-particle-testing-indianapolis"));
const PenetrantTestingIndianapolis = lazy(() => import("./pages/penetrant-testing-indianapolis"));
const EddyCurrentTestingIndianapolis = lazy(() => import("./pages/eddy-current-testing-indianapolis"));
const VisualTestingIndianapolis = lazy(() => import("./pages/visual-testing-indianapolis"));
const UltrasonicTestingSanDiego = lazy(() => import("./pages/ultrasonic-testing-san-diego"));
const RadiographicTestingSanDiego = lazy(() => import("./pages/radiographic-testing-san-diego"));
const MagneticParticleTestingSanDiego = lazy(() => import("./pages/magnetic-particle-testing-san-diego"));
const PenetrantTestingSanDiego = lazy(() => import("./pages/penetrant-testing-san-diego"));
const EddyCurrentTestingSanDiego = lazy(() => import("./pages/eddy-current-testing-san-diego"));
const VisualTestingSanDiego = lazy(() => import("./pages/visual-testing-san-diego"));
const UltrasonicTestingPortland = lazy(() => import("./pages/ultrasonic-testing-portland"));
const RadiographicTestingPortland = lazy(() => import("./pages/radiographic-testing-portland"));
const MagneticParticleTestingPortland = lazy(() => import("./pages/magnetic-particle-testing-portland"));
const PenetrantTestingPortland = lazy(() => import("./pages/penetrant-testing-portland"));
const EddyCurrentTestingPortland = lazy(() => import("./pages/eddy-current-testing-portland"));
const VisualTestingPortland = lazy(() => import("./pages/visual-testing-portland"));
const UltrasonicTestingSaltLakeCity = lazy(() => import("./pages/ultrasonic-testing-salt-lake-city"));
const RadiographicTestingSaltLakeCity = lazy(() => import("./pages/radiographic-testing-salt-lake-city"));
const MagneticParticleTestingSaltLakeCity = lazy(() => import("./pages/magnetic-particle-testing-salt-lake-city"));
const PenetrantTestingSaltLakeCity = lazy(() => import("./pages/penetrant-testing-salt-lake-city"));
const EddyCurrentTestingSaltLakeCity = lazy(() => import("./pages/eddy-current-testing-salt-lake-city"));
const VisualTestingSaltLakeCity = lazy(() => import("./pages/visual-testing-salt-lake-city"));
const UltrasonicTestingKansasCity = lazy(() => import("./pages/ultrasonic-testing-kansas-city"));
const RadiographicTestingKansasCity = lazy(() => import("./pages/radiographic-testing-kansas-city"));
const MagneticParticleTestingKansasCity = lazy(() => import("./pages/magnetic-particle-testing-kansas-city"));
const PenetrantTestingKansasCity = lazy(() => import("./pages/penetrant-testing-kansas-city"));
const EddyCurrentTestingKansasCity = lazy(() => import("./pages/eddy-current-testing-kansas-city"));
const VisualTestingKansasCity = lazy(() => import("./pages/visual-testing-kansas-city"));
const UltrasonicTestingStLouis = lazy(() => import("./pages/ultrasonic-testing-st-louis"));
const RadiographicTestingStLouis = lazy(() => import("./pages/radiographic-testing-st-louis"));
const MagneticParticleTestingStLouis = lazy(() => import("./pages/magnetic-particle-testing-st-louis"));
const PenetrantTestingStLouis = lazy(() => import("./pages/penetrant-testing-st-louis"));
const EddyCurrentTestingStLouis = lazy(() => import("./pages/eddy-current-testing-st-louis"));
const VisualTestingStLouis = lazy(() => import("./pages/visual-testing-st-louis"));
const UltrasonicTestingMilwaukee = lazy(() => import("./pages/ultrasonic-testing-milwaukee"));
const RadiographicTestingMilwaukee = lazy(() => import("./pages/radiographic-testing-milwaukee"));
const MagneticParticleTestingMilwaukee = lazy(() => import("./pages/magnetic-particle-testing-milwaukee"));
const PenetrantTestingMilwaukee = lazy(() => import("./pages/penetrant-testing-milwaukee"));
const EddyCurrentTestingMilwaukee = lazy(() => import("./pages/eddy-current-testing-milwaukee"));
const VisualTestingMilwaukee = lazy(() => import("./pages/visual-testing-milwaukee"));
const UltrasonicTestingCincinnati = lazy(() => import("./pages/ultrasonic-testing-cincinnati"));
const RadiographicTestingCincinnati = lazy(() => import("./pages/radiographic-testing-cincinnati"));
const MagneticParticleTestingCincinnati = lazy(() => import("./pages/magnetic-particle-testing-cincinnati"));
const PenetrantTestingCincinnati = lazy(() => import("./pages/penetrant-testing-cincinnati"));
const EddyCurrentTestingCincinnati = lazy(() => import("./pages/eddy-current-testing-cincinnati"));
const VisualTestingCincinnati = lazy(() => import("./pages/visual-testing-cincinnati"));
const UltrasonicTestingJacksonville = lazy(() => import("./pages/ultrasonic-testing-jacksonville"));
const RadiographicTestingJacksonville = lazy(() => import("./pages/radiographic-testing-jacksonville"));
const MagneticParticleTestingJacksonville = lazy(() => import("./pages/magnetic-particle-testing-jacksonville"));
const PenetrantTestingJacksonville = lazy(() => import("./pages/penetrant-testing-jacksonville"));
const EddyCurrentTestingJacksonville = lazy(() => import("./pages/eddy-current-testing-jacksonville"));
const VisualTestingJacksonville = lazy(() => import("./pages/visual-testing-jacksonville"));
// PART B: 60 EU Method+Location Pages (10 cities × 6 methods)
const UltrasonicTestingAberdeen = lazy(() => import("./pages/ultrasonic-testing-aberdeen"));
const RadiographicTestingAberdeen = lazy(() => import("./pages/radiographic-testing-aberdeen"));
const MagneticParticleTestingAberdeen = lazy(() => import("./pages/magnetic-particle-testing-aberdeen"));
const PenetrantTestingAberdeen = lazy(() => import("./pages/penetrant-testing-aberdeen"));
const EddyCurrentTestingAberdeen = lazy(() => import("./pages/eddy-current-testing-aberdeen"));
const VisualTestingAberdeen = lazy(() => import("./pages/visual-testing-aberdeen"));
const UltrasonicTestingHamburg = lazy(() => import("./pages/ultrasonic-testing-hamburg"));
const RadiographicTestingHamburg = lazy(() => import("./pages/radiographic-testing-hamburg"));
const MagneticParticleTestingHamburg = lazy(() => import("./pages/magnetic-particle-testing-hamburg"));
const PenetrantTestingHamburg = lazy(() => import("./pages/penetrant-testing-hamburg"));
const EddyCurrentTestingHamburg = lazy(() => import("./pages/eddy-current-testing-hamburg"));
const VisualTestingHamburg = lazy(() => import("./pages/visual-testing-hamburg"));
const UltrasonicTestingRotterdam = lazy(() => import("./pages/ultrasonic-testing-rotterdam"));
const RadiographicTestingRotterdam = lazy(() => import("./pages/radiographic-testing-rotterdam"));
const MagneticParticleTestingRotterdam = lazy(() => import("./pages/magnetic-particle-testing-rotterdam"));
const PenetrantTestingRotterdam = lazy(() => import("./pages/penetrant-testing-rotterdam"));
const EddyCurrentTestingRotterdam = lazy(() => import("./pages/eddy-current-testing-rotterdam"));
const VisualTestingRotterdam = lazy(() => import("./pages/visual-testing-rotterdam"));
const UltrasonicTestingStavanger = lazy(() => import("./pages/ultrasonic-testing-stavanger"));
const RadiographicTestingStavanger = lazy(() => import("./pages/radiographic-testing-stavanger"));
const MagneticParticleTestingStavanger = lazy(() => import("./pages/magnetic-particle-testing-stavanger"));
const PenetrantTestingStavanger = lazy(() => import("./pages/penetrant-testing-stavanger"));
const EddyCurrentTestingStavanger = lazy(() => import("./pages/eddy-current-testing-stavanger"));
const VisualTestingStavanger = lazy(() => import("./pages/visual-testing-stavanger"));
const UltrasonicTestingAntwerp = lazy(() => import("./pages/ultrasonic-testing-antwerp"));
const RadiographicTestingAntwerp = lazy(() => import("./pages/radiographic-testing-antwerp"));
const MagneticParticleTestingAntwerp = lazy(() => import("./pages/magnetic-particle-testing-antwerp"));
const PenetrantTestingAntwerp = lazy(() => import("./pages/penetrant-testing-antwerp"));
const EddyCurrentTestingAntwerp = lazy(() => import("./pages/eddy-current-testing-antwerp"));
const VisualTestingAntwerp = lazy(() => import("./pages/visual-testing-antwerp"));
const UltrasonicTestingMarseille = lazy(() => import("./pages/ultrasonic-testing-marseille"));
const RadiographicTestingMarseille = lazy(() => import("./pages/radiographic-testing-marseille"));
const MagneticParticleTestingMarseille = lazy(() => import("./pages/magnetic-particle-testing-marseille"));
const PenetrantTestingMarseille = lazy(() => import("./pages/penetrant-testing-marseille"));
const EddyCurrentTestingMarseille = lazy(() => import("./pages/eddy-current-testing-marseille"));
const VisualTestingMarseille = lazy(() => import("./pages/visual-testing-marseille"));
const UltrasonicTestingMilan = lazy(() => import("./pages/ultrasonic-testing-milan"));
const RadiographicTestingMilan = lazy(() => import("./pages/radiographic-testing-milan"));
const MagneticParticleTestingMilan = lazy(() => import("./pages/magnetic-particle-testing-milan"));
const PenetrantTestingMilan = lazy(() => import("./pages/penetrant-testing-milan"));
const EddyCurrentTestingMilan = lazy(() => import("./pages/eddy-current-testing-milan"));
const VisualTestingMilan = lazy(() => import("./pages/visual-testing-milan"));
const UltrasonicTestingBarcelona = lazy(() => import("./pages/ultrasonic-testing-barcelona"));
const RadiographicTestingBarcelona = lazy(() => import("./pages/radiographic-testing-barcelona"));
const MagneticParticleTestingBarcelona = lazy(() => import("./pages/magnetic-particle-testing-barcelona"));
const PenetrantTestingBarcelona = lazy(() => import("./pages/penetrant-testing-barcelona"));
const EddyCurrentTestingBarcelona = lazy(() => import("./pages/eddy-current-testing-barcelona"));
const VisualTestingBarcelona = lazy(() => import("./pages/visual-testing-barcelona"));
const UltrasonicTestingGdansk = lazy(() => import("./pages/ultrasonic-testing-gdansk"));
const RadiographicTestingGdansk = lazy(() => import("./pages/radiographic-testing-gdansk"));
const MagneticParticleTestingGdansk = lazy(() => import("./pages/magnetic-particle-testing-gdansk"));
const PenetrantTestingGdansk = lazy(() => import("./pages/penetrant-testing-gdansk"));
const EddyCurrentTestingGdansk = lazy(() => import("./pages/eddy-current-testing-gdansk"));
const VisualTestingGdansk = lazy(() => import("./pages/visual-testing-gdansk"));
const UltrasonicTestingEdinburgh = lazy(() => import("./pages/ultrasonic-testing-edinburgh"));
const RadiographicTestingEdinburgh = lazy(() => import("./pages/radiographic-testing-edinburgh"));
const MagneticParticleTestingEdinburgh = lazy(() => import("./pages/magnetic-particle-testing-edinburgh"));
const PenetrantTestingEdinburgh = lazy(() => import("./pages/penetrant-testing-edinburgh"));
const EddyCurrentTestingEdinburgh = lazy(() => import("./pages/eddy-current-testing-edinburgh"));
const VisualTestingEdinburgh = lazy(() => import("./pages/visual-testing-edinburgh"));
// PART C: 33 High-Value Pages
const NdtTrainingHouston = lazy(() => import("./pages/ndt-training-houston"));
const NdtTrainingNewYork = lazy(() => import("./pages/ndt-training-new-york"));
const NdtTrainingLosAngeles = lazy(() => import("./pages/ndt-training-los-angeles"));
const NdtTrainingChicago = lazy(() => import("./pages/ndt-training-chicago"));
const NdtTrainingDenver = lazy(() => import("./pages/ndt-training-denver"));
const NdtTrainingNewOrleans = lazy(() => import("./pages/ndt-training-new-orleans"));
const NdtTrainingDallas = lazy(() => import("./pages/ndt-training-dallas"));
const NdtTrainingPhiladelphia = lazy(() => import("./pages/ndt-training-philadelphia"));
const NdtTrainingPittsburgh = lazy(() => import("./pages/ndt-training-pittsburgh"));
const NdtTrainingAtlanta = lazy(() => import("./pages/ndt-training-atlanta"));
const AsntLevelIiiTraining = lazy(() => import("./pages/asnt-level-iii-training"));
const TrainingGapPage = lazy(() => import("./pages/TrainingGapPage")); // 2026-09-29 exam-prep family
const NdtLevel1Training = lazy(() => import("./pages/ndt-level-1-training"));
const NdtLevel2Training = lazy(() => import("./pages/ndt-level-2-training"));
const PhasedArrayTraining = lazy(() => import("./pages/phased-array-training"));
const OilGasNdtServices = lazy(() => import("./pages/oil-gas-ndt-services"));
const AerospaceNdtServices = lazy(() => import("./pages/aerospace-ndt-services"));
const PowerGenerationNdtServices = lazy(() => import("./pages/power-generation-ndt-services"));
const PetrochemicalNdtServices = lazy(() => import("./pages/petrochemical-ndt-services"));
const PipelineInspectionServices = lazy(() => import("./pages/pipeline-inspection-services"));
const MarineOffshoreNdtServices = lazy(() => import("./pages/marine-offshore-ndt-services"));
const NuclearNdtServices = lazy(() => import("./pages/nuclear-ndt-services"));
const ConstructionNdtServices = lazy(() => import("./pages/construction-ndt-services"));
const NdtErpSoftwareComparison = lazy(() => import("./pages/ndt-erp-software-comparison"));
const DigitalTwinNdtSoftware = lazy(() => import("./pages/digital-twin-ndt-software"));
const NdtSoftwareFeatures = lazy(() => import("./pages/ndt-software-features"));
const NdtDataManagement = lazy(() => import("./pages/ndt-data-management"));
const DigitalTwinsNdtGuide2026 = lazy(() => import("./pages/DigitalTwinsNdtGuide2026"));
const DigitalTwinVs3dModel = lazy(() => import("./pages/DigitalTwinVs3dModel"));
const DigitalTwinRoiCalculator = lazy(() => import("./pages/DigitalTwinRoiCalculator"));
const DigitalTwinReadinessQuiz = lazy(() => import("./pages/DigitalTwinReadinessQuiz"));
const DigitalTwinVendorComparison = lazy(() => import("./pages/DigitalTwinVendorComparison"));
const DigitalTwinApiMapping = lazy(() => import("./pages/DigitalTwinApiMapping"));
const NdtErpVsGenericErp = lazy(() => import("./pages/NdtErpVsGenericErp"));
const CompareAtlantisErpVsFloodlight = lazy(() => import("./pages/compare/AtlantisErpVsFloodlight"));
const NdtErpIntegrationMatrix = lazy(() => import("./pages/NdtErpIntegrationMatrix"));
const NdtErpRoiCalculator = lazy(() => import("./pages/NdtErpRoiCalculator"));
const NdtErpImplementationTimeline = lazy(() => import("./pages/NdtErpImplementationTimeline"));

// === Training expansion 2026-05-16 — 88 new city + country training pages ===
// All rendered via shared TrainingLocationPage with per-city profile data from
// src/data/training-cities.ts. Adds Training coverage from 17 → 100+ cities,
// closing the biggest product-line SEO coverage gap.
const NDTTrainingAbuDhabi = lazy(() => import("./pages/ndt-training-abu-dhabi"));
const NDTTrainingDammam = lazy(() => import("./pages/ndt-training-dammam"));
const NDTTrainingJubail = lazy(() => import("./pages/ndt-training-jubail"));
const NDTTrainingYanbu = lazy(() => import("./pages/ndt-training-yanbu"));
const NDTTrainingSharjah = lazy(() => import("./pages/ndt-training-sharjah"));
const NDTTrainingRasAlKhaimah = lazy(() => import("./pages/ndt-training-ras-al-khaimah"));
const NDTTrainingManama = lazy(() => import("./pages/ndt-training-manama"));
const NDTTrainingMuscat = lazy(() => import("./pages/ndt-training-muscat"));
const NDTTrainingSohar = lazy(() => import("./pages/ndt-training-sohar"));
const NDTTrainingKuwait = lazy(() => import("./pages/ndt-training-kuwait"));
const NDTTrainingQatar = lazy(() => import("./pages/ndt-training-qatar"));
const NDTTrainingAnchorage = lazy(() => import("./pages/ndt-training-anchorage"));
const NDTTrainingAustin = lazy(() => import("./pages/ndt-training-austin"));
const NDTTrainingBatonRouge = lazy(() => import("./pages/ndt-training-baton-rouge"));
const NDTTrainingBeaumont = lazy(() => import("./pages/ndt-training-beaumont"));
const NDTTrainingCincinnati = lazy(() => import("./pages/ndt-training-cincinnati"));
const NDTTrainingCleveland = lazy(() => import("./pages/ndt-training-cleveland"));
const NDTTrainingCorpusChristi = lazy(() => import("./pages/ndt-training-corpus-christi"));
const NDTTrainingDetroit = lazy(() => import("./pages/ndt-training-detroit"));
const NDTTrainingFortWorth = lazy(() => import("./pages/ndt-training-fort-worth"));
const NDTTrainingKansasCity = lazy(() => import("./pages/ndt-training-kansas-city"));
const NDTTrainingLakeCharles = lazy(() => import("./pages/ndt-training-lake-charles"));
const NDTTrainingMidland = lazy(() => import("./pages/ndt-training-midland"));
const NDTTrainingMilwaukee = lazy(() => import("./pages/ndt-training-milwaukee"));
const NDTTrainingMinneapolis = lazy(() => import("./pages/ndt-training-minneapolis"));
const NDTTrainingMobile = lazy(() => import("./pages/ndt-training-mobile"));
const NDTTrainingNashville = lazy(() => import("./pages/ndt-training-nashville"));
const NDTTrainingOklahomaCity = lazy(() => import("./pages/ndt-training-oklahoma-city"));
const NDTTrainingStLouis = lazy(() => import("./pages/ndt-training-st-louis"));
const NDTTrainingTulsa = lazy(() => import("./pages/ndt-training-tulsa"));
const NDTTrainingJacksonville = lazy(() => import("./pages/ndt-training-jacksonville"));
const NDTTrainingMiami = lazy(() => import("./pages/ndt-training-miami"));
const NDTTrainingPortland = lazy(() => import("./pages/ndt-training-portland"));
const NDTTrainingSaltLakeCity = lazy(() => import("./pages/ndt-training-salt-lake-city"));
const NDTTrainingSanDiego = lazy(() => import("./pages/ndt-training-san-diego"));
const NDTTrainingTampa = lazy(() => import("./pages/ndt-training-tampa"));
const NDTTrainingWashingtonDc = lazy(() => import("./pages/ndt-training-washington-dc"));
const NDTTrainingBaltimore = lazy(() => import("./pages/ndt-training-baltimore"));
const NDTTrainingIndianapolis = lazy(() => import("./pages/ndt-training-indianapolis"));
const NDTTrainingBoston = lazy(() => import("./pages/ndt-training-boston"));
const NDTTrainingSeattle = lazy(() => import("./pages/ndt-training-seattle"));
const NDTTrainingCalgary = lazy(() => import("./pages/ndt-training-calgary"));
const NDTTrainingEdmonton = lazy(() => import("./pages/ndt-training-edmonton"));
const NDTTrainingFortMcmurray = lazy(() => import("./pages/ndt-training-fort-mcmurray"));
const NDTTrainingHalifax = lazy(() => import("./pages/ndt-training-halifax"));
const NDTTrainingMontreal = lazy(() => import("./pages/ndt-training-montreal"));
const NDTTrainingVancouver = lazy(() => import("./pages/ndt-training-vancouver"));
const NDTTrainingWinnipeg = lazy(() => import("./pages/ndt-training-winnipeg"));
const NDTTrainingSarnia = lazy(() => import("./pages/ndt-training-sarnia"));
const NDTTrainingSaintJohn = lazy(() => import("./pages/ndt-training-saint-john"));
const NDTTrainingBangalore = lazy(() => import("./pages/ndt-training-bangalore"));
const NDTTrainingChennai = lazy(() => import("./pages/ndt-training-chennai"));
const NDTTrainingDelhi = lazy(() => import("./pages/ndt-training-delhi"));
const NDTTrainingKochi = lazy(() => import("./pages/ndt-training-kochi"));
const NDTTrainingKolkata = lazy(() => import("./pages/ndt-training-kolkata"));
const NDTTrainingMumbai = lazy(() => import("./pages/ndt-training-mumbai"));
const NDTTrainingHoChiMinh = lazy(() => import("./pages/ndt-training-ho-chi-minh"));
const NDTTrainingKualaLumpur = lazy(() => import("./pages/ndt-training-kuala-lumpur"));
const NDTTrainingShanghai = lazy(() => import("./pages/ndt-training-shanghai"));
const NDTTrainingBeijing = lazy(() => import("./pages/ndt-training-beijing"));
const NDTTrainingShenzhen = lazy(() => import("./pages/ndt-training-shenzhen"));
const NDTTrainingGuangzhou = lazy(() => import("./pages/ndt-training-guangzhou"));
const NDTTrainingTianjin = lazy(() => import("./pages/ndt-training-tianjin"));
const NDTTrainingQingdao = lazy(() => import("./pages/ndt-training-qingdao"));
const NDTTrainingAdelaide = lazy(() => import("./pages/ndt-training-adelaide"));
const NDTTrainingNewcastle = lazy(() => import("./pages/ndt-training-newcastle"));
const NDTTrainingGladstone = lazy(() => import("./pages/ndt-training-gladstone"));
const NDTTrainingDarwin = lazy(() => import("./pages/ndt-training-darwin"));
const NDTTrainingBrisbane = lazy(() => import("./pages/ndt-training-brisbane"));
const NDTTrainingMelbourne = lazy(() => import("./pages/ndt-training-melbourne"));
const NDTTrainingPerth = lazy(() => import("./pages/ndt-training-perth"));
const NDTTrainingSydney = lazy(() => import("./pages/ndt-training-sydney"));
const NDTTrainingLondon = lazy(() => import("./pages/ndt-training-london"));
const NDTTrainingGlasgow = lazy(() => import("./pages/ndt-training-glasgow"));
const NDTTrainingEdinburgh = lazy(() => import("./pages/ndt-training-edinburgh"));
const NDTTrainingOslo = lazy(() => import("./pages/ndt-training-oslo"));
const NDTTrainingStavanger = lazy(() => import("./pages/ndt-training-stavanger"));
const NDTTrainingRotterdam = lazy(() => import("./pages/ndt-training-rotterdam"));
const NDTTrainingAntwerp = lazy(() => import("./pages/ndt-training-antwerp"));
const NDTTrainingBarcelona = lazy(() => import("./pages/ndt-training-barcelona"));
const NDTTrainingHamburg = lazy(() => import("./pages/ndt-training-hamburg"));
const NDTTrainingMarseille = lazy(() => import("./pages/ndt-training-marseille"));
const NDTTrainingParis = lazy(() => import("./pages/ndt-training-paris"));
const NDTTrainingMilan = lazy(() => import("./pages/ndt-training-milan"));
const NDTTrainingGdansk = lazy(() => import("./pages/ndt-training-gdansk"));
const NDTTrainingLagos = lazy(() => import("./pages/ndt-training-lagos"));
const NDTTrainingPortHarcourt = lazy(() => import("./pages/ndt-training-port-harcourt"));
const NDTTrainingSaoPaulo = lazy(() => import("./pages/ndt-training-sao-paulo"));
const NDTTrainingMexicoCity = lazy(() => import("./pages/ndt-training-mexico-city"));
const NDTTrainingAustralia = lazy(() => import("./pages/ndt-training-australia"));
const NDTTrainingBrazil = lazy(() => import("./pages/ndt-training-brazil"));
const NDTTrainingCanada = lazy(() => import("./pages/ndt-training-canada"));
const NDTTrainingMalaysia = lazy(() => import("./pages/ndt-training-malaysia"));
const NDTTrainingNorway = lazy(() => import("./pages/ndt-training-norway"));
const NDTTrainingPhilippines = lazy(() => import("./pages/ndt-training-philippines"));
const NDTTrainingSouthKorea = lazy(() => import("./pages/ndt-training-south-korea"));
const NDTTrainingUae = lazy(() => import("./pages/ndt-training-uae"));
const NDTTrainingOman = lazy(() => import("./pages/ndt-training-oman"));
const NDTTrainingNigeria = lazy(() => import("./pages/ndt-training-nigeria"));
const NDTTrainingMexico = lazy(() => import("./pages/ndt-training-mexico"));
// === Training expansion 2026-05-24 ===
const NDTTrainingBaytown = lazy(() => import("./pages/ndt-training-baytown"));
const NDTTrainingGalveston = lazy(() => import("./pages/ndt-training-galveston"));
const NDTTrainingOdessa = lazy(() => import("./pages/ndt-training-odessa"));
const NDTTrainingPortArthur = lazy(() => import("./pages/ndt-training-port-arthur"));
const NDTTrainingPasadenaTexas = lazy(() => import("./pages/ndt-training-pasadena-texas"));
const NDTTrainingDeerPark = lazy(() => import("./pages/ndt-training-deer-park"));
const NDTTrainingSugarLand = lazy(() => import("./pages/ndt-training-sugar-land"));
const NDTTrainingJebelAli = lazy(() => import("./pages/ndt-training-jebel-ali"));
const NDTTrainingFujairah = lazy(() => import("./pages/ndt-training-fujairah"));
const NDTTrainingPune = lazy(() => import("./pages/ndt-training-pune"));
const NDTTrainingVadodara = lazy(() => import("./pages/ndt-training-vadodara"));
const NDTTrainingSurat = lazy(() => import("./pages/ndt-training-surat"));
const NDTTrainingHuntsville = lazy(() => import("./pages/ndt-training-huntsville"));
const NDTTrainingOrlando = lazy(() => import("./pages/ndt-training-orlando"));
const NDTTrainingNorfolk = lazy(() => import("./pages/ndt-training-norfolk"));
// === /Training expansion 2026-05-24 ===
// === Training day-2 expansion 2026-05-25 ===
const NDTTrainingRuwais = lazy(() => import("./pages/ndt-training-ruwais"));
const NDTTrainingMussafah = lazy(() => import("./pages/ndt-training-mussafah"));
const NDTTrainingRasTanura = lazy(() => import("./pages/ndt-training-ras-tanura"));
const NDTTrainingKhurais = lazy(() => import("./pages/ndt-training-khurais"));
const NDTTrainingShaybah = lazy(() => import("./pages/ndt-training-shaybah"));
const NDTTrainingKhobar = lazy(() => import("./pages/ndt-training-khobar"));
const NDTTrainingAbqaiq = lazy(() => import("./pages/ndt-training-abqaiq"));
const NDTTrainingAlZour = lazy(() => import("./pages/ndt-training-al-zour"));
const NDTTrainingKerteh = lazy(() => import("./pages/ndt-training-kerteh"));
const NDTTrainingManila = lazy(() => import("./pages/ndt-training-manila"));
const NDTTrainingBangkok = lazy(() => import("./pages/ndt-training-bangkok"));
const NDTTrainingBalikpapan = lazy(() => import("./pages/ndt-training-balikpapan"));
const NDTTrainingCilacap = lazy(() => import("./pages/ndt-training-cilacap"));
const NDTTrainingPengerang = lazy(() => import("./pages/ndt-training-pengerang"));
const NDTTrainingBintulu = lazy(() => import("./pages/ndt-training-bintulu"));
// === training expansion 2026-08-07 ===
const NDTTrainingRasLaffan = lazy(() => import("./pages/ndt-training-ras-laffan"));
const NDTTrainingMesaieed = lazy(() => import("./pages/ndt-training-mesaieed"));
const NDTTrainingUlsan = lazy(() => import("./pages/ndt-training-ulsan"));
const NDTTrainingJurongIsland = lazy(() => import("./pages/ndt-training-jurong-island"));
const NDTTrainingKarratha = lazy(() => import("./pages/ndt-training-karratha"));
const NDTTrainingBusan = lazy(() => import("./pages/ndt-training-busan"));
const NDTTrainingDalian = lazy(() => import("./pages/ndt-training-dalian"));
const NDTTrainingBatam = lazy(() => import("./pages/ndt-training-batam"));
const NDTTrainingPointLisas = lazy(() => import("./pages/ndt-training-point-lisas"));
const NDTTrainingAntofagasta = lazy(() => import("./pages/ndt-training-antofagasta"));
const NDTTrainingNashik = lazy(() => import("./pages/ndt-training-nashik"));
// === Training expansion 2026-08-11 — US aerospace/shipbuilding/nuclear gap cities ===
const NDTTrainingWichita = lazy(() => import("./pages/ndt-training-wichita"));
const NDTTrainingEastHartford = lazy(() => import("./pages/ndt-training-east-hartford"));
const NDTTrainingNorthCharleston = lazy(() => import("./pages/ndt-training-north-charleston"));
const NDTTrainingSavannah = lazy(() => import("./pages/ndt-training-savannah"));
const NDTTrainingAiken = lazy(() => import("./pages/ndt-training-aiken"));
const NDTTrainingPascagoula = lazy(() => import("./pages/ndt-training-pascagoula"));
const NDTTrainingGroton = lazy(() => import("./pages/ndt-training-groton"));
const NDTTrainingBathMaine = lazy(() => import("./pages/ndt-training-bath-maine"));
// === Training city expansion 2026-08-12 — 8 missing high-value US markets ===
const NDTTrainingNewportNews = lazy(() => import("./pages/ndt-training-newport-news"));
const NDTTrainingSiouxFalls = lazy(() => import("./pages/ndt-training-sioux-falls")); // NA training 2026-11-11
const NDTTrainingFargo = lazy(() => import("./pages/ndt-training-fargo")); // NA training 2026-11-11
const NDTTrainingTopeka = lazy(() => import("./pages/ndt-training-topeka")); // NA training 2026-11-11
const NDTTrainingManchesterNewHampshire = lazy(() => import("./pages/ndt-training-manchester-new-hampshire")); // NA training 2026-11-11
const NDTTrainingGillette = lazy(() => import("./pages/ndt-training-gillette")); // NA training 2026-11-11
const NDTTrainingCheyenne = lazy(() => import("./pages/ndt-training-cheyenne")); // NA training 2026-11-11
const NDTTrainingGulfportMississippi = lazy(() => import("./pages/ndt-training-gulfport-mississippi")); // NA training 2026-11-11
const NDTTrainingElko = lazy(() => import("./pages/ndt-training-elko")); // NA training 2026-11-11
const NDTTrainingFresno = lazy(() => import("./pages/ndt-training-fresno")); // NA training 2026-11-11
const NDTTrainingLaredo = lazy(() => import("./pages/ndt-training-laredo")); // NA training 2026-11-11
const NDTTrainingRoanoke = lazy(() => import("./pages/ndt-training-roanoke")); // NA training 2026-11-11
const NDTTrainingNewHaven = lazy(() => import("./pages/ndt-training-new-haven")); // NA training 2026-11-11
const NDTTrainingWorcester = lazy(() => import("./pages/ndt-training-worcester")); // NA training 2026-11-11
const NDTTrainingSpringfieldMissouri = lazy(() => import("./pages/ndt-training-springfield-missouri")); // NA training 2026-11-11
const NDTTrainingKalamazoo = lazy(() => import("./pages/ndt-training-kalamazoo")); // NA training 2026-11-11
const NDTTrainingSouthBend = lazy(() => import("./pages/ndt-training-south-bend")); // NA training 2026-11-11
const NDTTrainingYoungstown = lazy(() => import("./pages/ndt-training-youngstown")); // NA training 2026-11-11
const NDTTrainingWilmingtonDelaware = lazy(() => import("./pages/ndt-training-wilmington-delaware")); // NA training 2026-11-11
const NDTTrainingLindenNewJersey = lazy(() => import("./pages/ndt-training-linden-new-jersey")); // NA training 2026-11-11
const NDTTrainingVictoriaTexas = lazy(() => import("./pages/ndt-training-victoria-texas")); // NA training 2026-11-11
const NDTTrainingLubbock = lazy(() => import("./pages/ndt-training-lubbock")); // NA training 2026-11-11
const NDTTrainingBoise = lazy(() => import("./pages/ndt-training-boise")); // NA training 2026-11-11
const NDTTrainingLincolnNebraska = lazy(() => import("./pages/ndt-training-lincoln-nebraska")); // NA training 2026-11-11
const NDTTrainingDaytonaBeach = lazy(() => import("./pages/ndt-training-daytona-beach")); // NA training 2026-11-11
const NDTTrainingWestPalmBeach = lazy(() => import("./pages/ndt-training-west-palm-beach")); // NA training 2026-11-11
const NDTTrainingLongviewTexas = lazy(() => import("./pages/ndt-training-longview-texas")); // NA training 2026-11-11
const NDTTrainingCharlestonWestVirginia = lazy(() => import("./pages/ndt-training-charleston-west-virginia")); // NA training 2026-11-11
const NDTTrainingAkron = lazy(() => import("./pages/ndt-training-akron")); // NA training 2026-11-11
const NDTTrainingWarnerRobins = lazy(() => import("./pages/ndt-training-warner-robins")); // NA training 2026-11-11
const NDTTrainingDecaturAlabama = lazy(() => import("./pages/ndt-training-decatur-alabama")); // NA training 2026-11-11
const NDTTrainingEverett = lazy(() => import("./pages/ndt-training-everett")); // US training 2026-11-23
const NDTTrainingBremerton = lazy(() => import("./pages/ndt-training-bremerton")); // US training 2026-11-23
const NDTTrainingPensacola = lazy(() => import("./pages/ndt-training-pensacola")); // US training 2026-11-23
const NDTTrainingMelbourneFlorida = lazy(() => import("./pages/ndt-training-melbourne-florida")); // US training 2026-11-23
const NDTTrainingGreensboro = lazy(() => import("./pages/ndt-training-greensboro")); // US training 2026-11-23
const NDTTrainingColumbiaSouthCarolina = lazy(() => import("./pages/ndt-training-columbia-south-carolina")); // US training 2026-11-23
const NDTTrainingAugusta = lazy(() => import("./pages/ndt-training-augusta")); // US training 2026-11-23
const NDTTrainingFortWayne = lazy(() => import("./pages/ndt-training-fort-wayne")); // US training 2026-11-23
const NDTTrainingEvansville = lazy(() => import("./pages/ndt-training-evansville")); // US training 2026-11-23
const NDTTrainingRochesterNewYork = lazy(() => import("./pages/ndt-training-rochester-new-york")); // US training 2026-11-23
const NDTTrainingSyracuse = lazy(() => import("./pages/ndt-training-syracuse")); // US training 2026-11-23
const NDTTrainingHarrisburg = lazy(() => import("./pages/ndt-training-harrisburg")); // US training 2026-11-23
const NDTTrainingAmarillo = lazy(() => import("./pages/ndt-training-amarillo")); // US training 2026-11-23
const NDTTrainingPalmdale = lazy(() => import("./pages/ndt-training-palmdale")); // US training 2026-11-23
const NDTTrainingCedarRapids = lazy(() => import("./pages/ndt-training-cedar-rapids")); // US training 2026-11-23
const NDTTrainingGreenBay = lazy(() => import("./pages/ndt-training-green-bay")); // US training 2026-11-23
const NDTTrainingPueblo = lazy(() => import("./pages/ndt-training-pueblo")); // US training 2026-11-23
const NDTTrainingLimaOhio = lazy(() => import("./pages/ndt-training-lima-ohio")); // US training 2026-11-23
const NDTTrainingJoliet = lazy(() => import("./pages/ndt-training-joliet")); // US training 2026-11-23
const NDTTrainingRockford = lazy(() => import("./pages/ndt-training-rockford")); // US training 2026-11-23
const NDTTrainingSacramento = lazy(() => import("./pages/ndt-training-sacramento")); // NA training 2026-11-11
const NDTTrainingLongBeach = lazy(() => import("./pages/ndt-training-long-beach")); // NA training 2026-11-11
const NDTTrainingBakersfield = lazy(() => import("./pages/ndt-training-bakersfield")); // NA training 2026-11-11
const NDTTrainingTucson = lazy(() => import("./pages/ndt-training-tucson")); // NA training 2026-11-11
const NDTTrainingReno = lazy(() => import("./pages/ndt-training-reno")); // NA training 2026-11-11
const NDTTrainingColoradoSprings = lazy(() => import("./pages/ndt-training-colorado-springs")); // NA training 2026-11-11
const NDTTrainingSpokane = lazy(() => import("./pages/ndt-training-spokane")); // NA training 2026-11-11
const NDTTrainingTacoma = lazy(() => import("./pages/ndt-training-tacoma")); // NA training 2026-11-11
const NDTTrainingOgden = lazy(() => import("./pages/ndt-training-ogden")); // NA training 2026-11-11
const NDTTrainingFarmington = lazy(() => import("./pages/ndt-training-farmington")); // NA training 2026-11-11
const NDTTrainingHobbs = lazy(() => import("./pages/ndt-training-hobbs")); // NA training 2026-11-11
const NDTTrainingCasper = lazy(() => import("./pages/ndt-training-casper")); // NA training 2026-11-11
const NDTTrainingFairbanks = lazy(() => import("./pages/ndt-training-fairbanks")); // NA training 2026-11-11
const NDTTrainingLafayette = lazy(() => import("./pages/ndt-training-lafayette")); // NA training 2026-11-11
const NDTTrainingHouma = lazy(() => import("./pages/ndt-training-houma")); // NA training 2026-11-11
const NDTTrainingShreveport = lazy(() => import("./pages/ndt-training-shreveport")); // NA training 2026-11-11
const NDTTrainingFreeport = lazy(() => import("./pages/ndt-training-freeport")); // NA training 2026-11-11
const NDTTrainingBrownsville = lazy(() => import("./pages/ndt-training-brownsville")); // NA training 2026-11-11
const NDTTrainingBirmingham = lazy(() => import("./pages/ndt-training-birmingham")); // NA training 2026-11-11
const NDTTrainingMemphis = lazy(() => import("./pages/ndt-training-memphis")); // NA training 2026-11-11
const NDTTrainingLouisville = lazy(() => import("./pages/ndt-training-louisville")); // NA training 2026-11-11
const NDTTrainingKnoxville = lazy(() => import("./pages/ndt-training-knoxville")); // NA training 2026-11-11
const NDTTrainingChattanooga = lazy(() => import("./pages/ndt-training-chattanooga")); // NA training 2026-11-11
const NDTTrainingGreenvilleSouthCarolina = lazy(() => import("./pages/ndt-training-greenville-south-carolina")); // NA training 2026-11-11
const NDTTrainingRaleigh = lazy(() => import("./pages/ndt-training-raleigh")); // NA training 2026-11-11
const NDTTrainingWilmingtonNorthCarolina = lazy(() => import("./pages/ndt-training-wilmington-north-carolina")); // NA training 2026-11-11
const NDTTrainingRichmond = lazy(() => import("./pages/ndt-training-richmond")); // NA training 2026-11-11
const NDTTrainingLynchburg = lazy(() => import("./pages/ndt-training-lynchburg")); // NA training 2026-11-11
const NDTTrainingPortsmouthNewHampshire = lazy(() => import("./pages/ndt-training-portsmouth-new-hampshire")); // NA training 2026-11-11
const NDTTrainingAlbany = lazy(() => import("./pages/ndt-training-albany")); // NA training 2026-11-11
const NDTTrainingErie = lazy(() => import("./pages/ndt-training-erie")); // NA training 2026-11-11
const NDTTrainingAllentown = lazy(() => import("./pages/ndt-training-allentown")); // NA training 2026-11-11
const NDTTrainingToledo = lazy(() => import("./pages/ndt-training-toledo")); // NA training 2026-11-11
const NDTTrainingDayton = lazy(() => import("./pages/ndt-training-dayton")); // NA training 2026-11-11
const NDTTrainingGrandRapids = lazy(() => import("./pages/ndt-training-grand-rapids")); // NA training 2026-11-11
const NDTTrainingPeoria = lazy(() => import("./pages/ndt-training-peoria")); // NA training 2026-11-11
const NDTTrainingToronto = lazy(() => import("./pages/ndt-training-toronto")); // NA training 2026-11-11
const NDTTrainingHamiltonOntario = lazy(() => import("./pages/ndt-training-hamilton-ontario")); // NA training 2026-11-11
const NDTTrainingSudbury = lazy(() => import("./pages/ndt-training-sudbury")); // NA training 2026-11-11
const NDTTrainingRegina = lazy(() => import("./pages/ndt-training-regina")); // NA training 2026-11-11
const NDTTrainingSaskatoon = lazy(() => import("./pages/ndt-training-saskatoon")); // NA training 2026-11-11
const NDTTrainingRedDeer = lazy(() => import("./pages/ndt-training-red-deer")); // NA training 2026-11-11
const NDTTrainingGrandePrairie = lazy(() => import("./pages/ndt-training-grande-prairie")); // NA training 2026-11-11
const NDTTrainingKitimat = lazy(() => import("./pages/ndt-training-kitimat")); // NA training 2026-11-11
const NDTTrainingOakRidge = lazy(() => import("./pages/ndt-training-oak-ridge"));
const NDTTrainingRichland = lazy(() => import("./pages/ndt-training-richland"));
const NDTTrainingIdahoFalls = lazy(() => import("./pages/ndt-training-idaho-falls"));
const NDTTrainingTexasCity = lazy(() => import("./pages/ndt-training-texas-city"));
const NDTTrainingSanAntonio = lazy(() => import("./pages/ndt-training-san-antonio"));
const NDTTrainingBillings = lazy(() => import("./pages/ndt-training-billings"));
const NDTTrainingWilliston = lazy(() => import("./pages/ndt-training-williston"));
// === Training state-level expansion 2026-08-11 — 13 zero-presence states ===
const NDTTrainingArkansas = lazy(() => import("./pages/ndt-training-arkansas"));
const NDTTrainingDelaware = lazy(() => import("./pages/ndt-training-delaware"));
const NDTTrainingHawaii = lazy(() => import("./pages/ndt-training-hawaii"));
const NDTTrainingIdaho = lazy(() => import("./pages/ndt-training-idaho"));
const NDTTrainingIowa = lazy(() => import("./pages/ndt-training-iowa"));
const NDTTrainingNebraska = lazy(() => import("./pages/ndt-training-nebraska"));
const NDTTrainingNevada = lazy(() => import("./pages/ndt-training-nevada"));
const NDTTrainingNewHampshire = lazy(() => import("./pages/ndt-training-new-hampshire"));
const NDTTrainingNewMexico = lazy(() => import("./pages/ndt-training-new-mexico"));
const NDTTrainingRhodeIsland = lazy(() => import("./pages/ndt-training-rhode-island"));
const NDTTrainingSouthDakota = lazy(() => import("./pages/ndt-training-south-dakota"));
const NDTTrainingVermont = lazy(() => import("./pages/ndt-training-vermont"));
const NDTTrainingWestVirginia = lazy(() => import("./pages/ndt-training-west-virginia"));
const CorporateTrainingHydrogenEconomy = lazy(() => import("./pages/corporate-training/HydrogenEconomy"));
const CorporateTrainingAmmoniaPlants = lazy(() => import("./pages/corporate-training/AmmoniaPlants"));
const CorporateTrainingBatteryManufacturing = lazy(() => import("./pages/corporate-training/BatteryManufacturing"));
const CorporateTrainingDataCenters = lazy(() => import("./pages/corporate-training/DataCenters"));
const CorporateTrainingRailInfrastructure = lazy(() => import("./pages/corporate-training/RailInfrastructure"));

// === Phase 1 buyer-intent money pages 2026-07-27 ===
// Head-term destinations for the demand clusters the 2026-07-27 GSC audit found
// unranked or landing on the wrong page ("ndt software", "inspection management
// software", "asset integrity management software", "erp oil and gas malaysia",
// "construction erp singapore"). Content lives in src/data/money-pages.ts.
const NdtInspectionSoftware = lazy(() => import("./pages/ndt-inspection-software"));
const InspectionManagementSoftware = lazy(() => import("./pages/inspection-management-software"));
const AssetIntegrityManagementSoftware = lazy(() => import("./pages/asset-integrity-management-software"));
const ErpOilGasMalaysia = lazy(() => import("./pages/erp-oil-gas-malaysia"));
const ErpConstructionSingapore = lazy(() => import("./pages/erp-construction-singapore"));
// === END Phase 1 buyer-intent money pages 2026-07-27 ===

// === Phase 2 competitor-comparison expansion 2026-07-27 ===
// Competitor comparisons are the best-performing DT asset class in GSC
// (atlantis-dt-vs-ge-predix: 663 impr/90d at pos 11.4) because the searcher
// already has a shortlist. Extending to the integrity-specialist and enterprise
// vendors that appear on real shortlists but had no page.
const AtlantisDtVsAnteaIms = lazy(() => import("./pages/compare/AtlantisDtVsAnteaIms"));
const AtlantisDtVsCenoscoIms = lazy(() => import("./pages/compare/AtlantisDtVsCenoscoIms"));
const AtlantisDtVsMetegrityVisions = lazy(() => import("./pages/compare/AtlantisDtVsMetegrityVisions"));
const AtlantisDtVsSpheraAssetIntegrity = lazy(() => import("./pages/compare/AtlantisDtVsSpheraAssetIntegrity"));
const AtlantisDtVsSapApm = lazy(() => import("./pages/compare/AtlantisDtVsSapApm"));
// === END Phase 2 competitor-comparison expansion 2026-07-27 ===

// === Phase 4 BOFU buyer posts 2026-07-27 ===
// 61% of site clicks land on blog content written for exam candidates and job
// seekers. These posts are written for the ERP/DT buying committee instead —
// QA managers, operations managers and integrity engineers inside inspection
// companies. Content lives in src/data/bofu-posts.ts.
const BofuTrackingAsntCertificationExpiryAtScale = lazy(() => import("./pages/blog/tracking-asnt-certification-expiry-at-scale"));
const BofuCalibrationComplianceIso17025InspectionLabs = lazy(() => import("./pages/blog/calibration-compliance-iso-17025-inspection-labs"));
const BofuPassingAnApi653ClientAuditEvidencePack = lazy(() => import("./pages/blog/passing-an-api-653-client-audit-evidence-pack"));
const BofuMultiCrewInspectionSchedulingWithoutDoubleBooking = lazy(() => import("./pages/blog/multi-crew-inspection-scheduling-without-double-booking"));
const BofuWhatToLookForInNdtReportingSoftware = lazy(() => import("./pages/blog/what-to-look-for-in-ndt-reporting-software"));
const BofuReplacingSpreadsheetsInAnInspectionBusiness = lazy(() => import("./pages/blog/replacing-spreadsheets-in-an-inspection-business"));
const BofuInspectionJobCostingWhyContractsLookProfitable = lazy(() => import("./pages/blog/inspection-job-costing-why-contracts-look-profitable"));
const BofuOfflineFieldDataCaptureForInspectionCrews = lazy(() => import("./pages/blog/offline-field-data-capture-for-inspection-crews"));
const BofuDocumentControlForNdtProceduresAndWrittenPractices = lazy(() => import("./pages/blog/document-control-for-ndt-procedures-and-written-practices"));
const BofuBuildingACmlRegisterThatSurvivesTenYears = lazy(() => import("./pages/blog/building-a-cml-register-that-survives-ten-years"));
const BofuCmmsVsEamVsInspectionManagementSoftware = lazy(() => import("./pages/blog/cmms-vs-eam-vs-inspection-management-software"));
const BofuOperatorPreMobilisationChecksWhatTheyAskFor = lazy(() => import("./pages/blog/operator-pre-mobilisation-checks-what-they-ask-for"));
const BofuProvingRbiInspectionIntervalsToARegulator = lazy(() => import("./pages/blog/proving-rbi-inspection-intervals-to-a-regulator"));
// === END Phase 4 BOFU buyer posts 2026-07-27 ===

// === ERP Track A business resources 2026-07-30 ===
// The 2026-07-29 audit concluded ERP cannot win generic business-software search
// from this link profile. Track A instead harvests the audience already on the
// site (~141k impressions/month on inspection and certification content, read by
// the people who actually buy this software). The /resources cluster is the
// proven vehicle — it converts at roughly a 5% CTR and already fires
// template_download, so the funnel is measurable from day one.
const ResBusinessSoftwareEvaluationChecklist = lazy(() => import("./pages/resources/business-software-evaluation-checklist"));
const ResNdtSoftwareBuyerChecklist = lazy(() => import("./pages/resources/ndt-software-buyer-checklist")); // 2026-10-10 §48
const ResSpreadsheetToSystemMigrationPlan = lazy(() => import("./pages/resources/spreadsheet-to-system-migration-plan"));
const ResQualificationAndCalibrationRegister = lazy(() => import("./pages/resources/qualification-and-calibration-register"));
const ResContractMarginWorksheet = lazy(() => import("./pages/resources/contract-margin-worksheet"));
const ResClientAuditEvidencePackChecklist = lazy(() => import("./pages/resources/client-audit-evidence-pack-checklist"));
// === END ERP Track A business resources 2026-07-30 ===
// === /Training day-2 expansion 2026-05-25 ===


export default function RouteTable() { return (
<Routes>
                     <Route path="/" element={<LazyRoute Component={Index} />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/privacy-policy" element={<LazyRoute Component={PrivacyPolicy} />} />
                  <Route path="/brochure" element={<LazyRoute Component={Brochure} />} />
                  <Route path="/careers" element={<LazyRoute Component={Careers} />} />
                  <Route path="/careers/business-development-executive-hyderabad" element={<LazyRoute Component={CareerJob} />} />
                  <Route path="/careers/freelance-ut-technician-usa" element={<LazyRoute Component={CareerJob} />} />
                  <Route path="/industry" element={<LazyRoute Component={IndustrialAnimation} />} />
                  <Route path="/training" element={<Training />} />
                  <Route path="/training-usa" element={<TrainingUSA />} />
                  <Route path="/training-me" element={<TrainingMiddleEast />} />
                  <Route path="/training-india" element={<TrainingIndia />} />
                  <Route path="/consulting" element={<ConsultingServices />} />
                  <Route path="/consulting-usa" element={<ConsultingServicesUSA />} />
                  <Route path="/consulting-me" element={<ConsultingServicesMiddleEast />} />
                  <Route path="/consulting-india" element={<ConsultingServicesIndia />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/:slug" element={<BlogDetail />} />
                  <Route path="/glossary" element={<LazyRoute Component={Glossary} />} />
                  <Route path="/glossary/:slug" element={<LazyRoute Component={GlossaryTerm} />} />
                  <Route
                     path="/blog/ultrasonic-testing"
                     element={<UltrasonicTesting />}
                  />
                  <Route
                     path="/blog/magnetic-particle-testing"
                     element={<MagneticParticleTesting />}
                  />
                  <Route path="/blog/visual-testing" element={<VisualTesting />} />
                  <Route
                     path="/blog/eddy-current-testing"
                     element={<EddyCurrentTesting />}
                  />
                  <Route path="/phased-array-ut" element={<PhasedArrayUT />} />
                  <Route path="/tofd-testing" element={<TOFDTesting />} />
                  <Route
                     path="/digital-twins"
                     element={<DigitalTwins />}
                  />
                  <Route
                     path="/digital-twins-experience"
                     element={<DigitalTwinsExperience />}
                  />
                  <Route path="/erp" element={<Erp />} />
                  <Route path="/erp/pricing" element={<ErpPricing />} />
                  <Route path="/erp/solutions" element={<ErpSolutionsHub />} />
                  <Route path="/erp/solutions/:slug" element={<ErpSolutionPage />} />
                  <Route path="/erp/apps" element={<ErpAppsHub />} />
                  <Route path="/business-consulting" element={<BusinessConsulting />} />
                  <Route path="/erp/apps/:app" element={<ErpAppPage />} />
                  <Route path="/erp/apps/:app/:region" element={<ErpAppPage />} />
                  <Route path="/practical-ndt" element={<PracticalNdt />} />
                  {PRACTICAL_SIM_SLUGS.map((slug) => <Route key={`psim-${slug}`} path={`/practical-ndt/${slug}`} element={<LazyRoute Component={PracticalNdtSimulatorPage} componentProps={{ slug }} />} />)}
                  <Route path="/inspection-services" element={<InspectionServices />} />
                  <Route path="/practical-ndt-houston" element={<PracticalNdtHouston />} />
                  <Route path="/practical-ndt-dallas" element={<PracticalNdtDallas />} />
                  <Route path="/practical-ndt-calgary" element={<PracticalNdtCalgary />} />
                  <Route path="/practical-ndt-edmonton" element={<PracticalNdtEdmonton />} />
                  <Route path="/practical-ndt-denver" element={<PracticalNdtDenver />} />
                  <Route path="/practical-ndt-pittsburgh" element={<PracticalNdtPittsburgh />} />
                  <Route path="/practical-ndt-new-orleans" element={<PracticalNdtNewOrleans />} />
                  <Route path="/practical-ndt-baton-rouge" element={<PracticalNdtBatonRouge />} />
                  <Route path="/practical-ndt-beaumont" element={<PracticalNdtBeaumont />} />
                  <Route path="/practical-ndt-corpus-christi" element={<PracticalNdtCorpusChristi />} />
                  <Route path="/practical-ndt-tulsa" element={<PracticalNdtTulsa />} />
                  <Route path="/practical-ndt-midland" element={<PracticalNdtMidland />} />
                  <Route path="/practical-ndt-toronto" element={<PracticalNdtToronto />} />
                  <Route path="/practical-ndt-los-angeles" element={<PracticalNdtLosAngeles />} />
                  <Route path="/practical-ndt-aberdeen" element={<PracticalNdtAberdeen />} />
                  <Route path="/practical-ndt-rotterdam" element={<PracticalNdtRotterdam />} />
                  <Route path="/practical-ndt-stavanger" element={<PracticalNdtStavanger />} />
                  <Route path="/practical-ndt-teesside" element={<PracticalNdtTeesside />} />
                  <Route path="/practical-ndt-perth" element={<PracticalNdtPerth />} />
                  <Route path="/practical-ndt-brisbane" element={<PracticalNdtBrisbane />} />
                  <Route path="/practical-ndt-melbourne" element={<PracticalNdtMelbourne />} />
                  <Route path="/practical-ndt-tokyo" element={<PracticalNdtTokyo />} />
                  <Route path="/practical-ndt-singapore" element={<PracticalNdtSingapore />} />
                  <Route path="/practical-ndt-hamburg" element={<PracticalNdtHamburg />} />
                  <Route path="/practical-ndt-antwerp" element={<PracticalNdtAntwerp />} />
                  <Route path="/practical-ndt-mumbai" element={<PracticalNdtMumbai />} />
                  <Route path="/practical-ndt-chennai" element={<PracticalNdtChennai />} />
                  <Route path="/practical-ndt-hyderabad" element={<PracticalNdtHyderabad />} />
                  <Route path="/practical-ndt-dubai" element={<PracticalNdtDubai />} />
                  <Route path="/practical-ndt-abu-dhabi" element={<PracticalNdtAbuDhabi />} />
                  <Route path="/practical-ndt-kuala-lumpur" element={<PracticalNdtKualaLumpur />} />
                  <Route path="/practical-ndt-ho-chi-minh-city" element={<PracticalNdtHoChiMinhCity />} />
                  <Route path="/practical-ndt-auckland" element={<PracticalNdtAuckland />} />
                  <Route path="/practical-ndt-yokohama" element={<PracticalNdtYokohama />} />
                  <Route path="/practical-ndt-riyadh" element={<PracticalNdtRiyadh />} />
                  <Route path="/practical-ndt-dammam" element={<PracticalNdtDammam />} />
                  <Route path="/practical-ndt-doha" element={<PracticalNdtDoha />} />
                  <Route path="/practical-ndt-lagos" element={<PracticalNdtLagos />} />
                  <Route path="/practical-ndt-johannesburg" element={<PracticalNdtJohannesburg />} />
                  <Route path="/practical-ndt-jakarta" element={<PracticalNdtJakarta />} />
                  <Route path="/practical-ndt-manila" element={<PracticalNdtManila />} />
                  <Route path="/practical-ndt-port-arthur" element={<PracticalNdtPortArthur />} />
                  <Route path="/practical-ndt-texas-city" element={<PracticalNdtTexasCity />} />
                  <Route path="/practical-ndt-freeport" element={<PracticalNdtFreeport />} />
                  <Route path="/practical-ndt-galveston" element={<PracticalNdtGalveston />} />
                  <Route path="/practical-ndt-san-antonio" element={<PracticalNdtSanAntonio />} />
                  <Route path="/practical-ndt-victoria-tx" element={<PracticalNdtVictoriaTx />} />
                  <Route path="/practical-ndt-abilene" element={<PracticalNdtAbilene />} />
                  <Route path="/practical-ndt-amarillo" element={<PracticalNdtAmarillo />} />
                  <Route path="/practical-ndt-longview" element={<PracticalNdtLongview />} />
                  <Route path="/practical-ndt-lake-charles" element={<PracticalNdtLakeCharles />} />
                  <Route path="/practical-ndt-lafayette-la" element={<PracticalNdtLafayetteLa />} />
                  <Route path="/practical-ndt-shreveport" element={<PracticalNdtShreveport />} />
                  <Route path="/practical-ndt-houma" element={<PracticalNdtHouma />} />
                  <Route path="/practical-ndt-oklahoma-city" element={<PracticalNdtOklahomaCity />} />
                  <Route path="/practical-ndt-ponca-city" element={<PracticalNdtPoncaCity />} />
                  <Route path="/practical-ndt-greeley" element={<PracticalNdtGreeley />} />
                  <Route path="/practical-ndt-casper" element={<PracticalNdtCasper />} />
                  <Route path="/practical-ndt-cheyenne" element={<PracticalNdtCheyenne />} />
                  <Route path="/practical-ndt-billings" element={<PracticalNdtBillings />} />
                  <Route path="/practical-ndt-bismarck" element={<PracticalNdtBismarck />} />
                  <Route path="/practical-ndt-williston" element={<PracticalNdtWilliston />} />
                  <Route path="/practical-ndt-salt-lake-city" element={<PracticalNdtSaltLakeCity />} />
                  <Route path="/practical-ndt-reno" element={<PracticalNdtReno />} />
                  <Route path="/practical-ndt-las-vegas" element={<PracticalNdtLasVegas />} />
                  <Route path="/practical-ndt-phoenix" element={<PracticalNdtPhoenix />} />
                  <Route path="/practical-ndt-tucson" element={<PracticalNdtTucson />} />
                  <Route path="/practical-ndt-albuquerque" element={<PracticalNdtAlbuquerque />} />
                  <Route path="/practical-ndt-bakersfield" element={<PracticalNdtBakersfield />} />
                  <Route path="/practical-ndt-long-beach" element={<PracticalNdtLongBeach />} />
                  <Route path="/practical-ndt-san-francisco-bay" element={<PracticalNdtSanFranciscoBay />} />
                  <Route path="/practical-ndt-san-diego" element={<PracticalNdtSanDiego />} />
                  <Route path="/practical-ndt-sacramento" element={<PracticalNdtSacramento />} />
                  <Route path="/practical-ndt-fresno" element={<PracticalNdtFresno />} />
                  <Route path="/practical-ndt-seattle" element={<PracticalNdtSeattle />} />
                  <Route path="/practical-ndt-tacoma" element={<PracticalNdtTacoma />} />
                  <Route path="/practical-ndt-portland" element={<PracticalNdtPortland />} />
                  <Route path="/practical-ndt-anchorage" element={<PracticalNdtAnchorage />} />
                  <Route path="/practical-ndt-chicago" element={<PracticalNdtChicago />} />
                  <Route path="/practical-ndt-peoria" element={<PracticalNdtPeoria />} />
                  <Route path="/practical-ndt-detroit" element={<PracticalNdtDetroit />} />
                  <Route path="/practical-ndt-flint" element={<PracticalNdtFlint />} />
                  <Route path="/practical-ndt-cleveland" element={<PracticalNdtCleveland />} />
                  <Route path="/practical-ndt-toledo" element={<PracticalNdtToledo />} />
                  <Route path="/practical-ndt-cincinnati" element={<PracticalNdtCincinnati />} />
                  <Route path="/practical-ndt-akron" element={<PracticalNdtAkron />} />
                  <Route path="/practical-ndt-youngstown" element={<PracticalNdtYoungstown />} />
                  <Route path="/practical-ndt-indianapolis" element={<PracticalNdtIndianapolis />} />
                  <Route path="/practical-ndt-gary" element={<PracticalNdtGary />} />
                  <Route path="/practical-ndt-milwaukee" element={<PracticalNdtMilwaukee />} />
                  <Route path="/practical-ndt-green-bay" element={<PracticalNdtGreenBay />} />
                  <Route path="/practical-ndt-minneapolis" element={<PracticalNdtMinneapolis />} />
                  <Route path="/practical-ndt-duluth" element={<PracticalNdtDuluth />} />
                  <Route path="/practical-ndt-st-louis" element={<PracticalNdtStLouis />} />
                  <Route path="/practical-ndt-kansas-city" element={<PracticalNdtKansasCity />} />
                  <Route path="/practical-ndt-wichita" element={<PracticalNdtWichita />} />
                  <Route path="/practical-ndt-omaha" element={<PracticalNdtOmaha />} />
                  <Route path="/practical-ndt-des-moines" element={<PracticalNdtDesMoines />} />
                  <Route path="/practical-ndt-new-york" element={<PracticalNdtNewYork />} />
                  <Route path="/practical-ndt-buffalo" element={<PracticalNdtBuffalo />} />
                  <Route path="/practical-ndt-rochester-ny" element={<PracticalNdtRochesterNy />} />
                  <Route path="/practical-ndt-albany" element={<PracticalNdtAlbany />} />
                  <Route path="/practical-ndt-philadelphia" element={<PracticalNdtPhiladelphia />} />
                  <Route path="/practical-ndt-erie" element={<PracticalNdtErie />} />
                  <Route path="/practical-ndt-harrisburg" element={<PracticalNdtHarrisburg />} />
                  <Route path="/practical-ndt-baltimore" element={<PracticalNdtBaltimore />} />
                  <Route path="/practical-ndt-newark" element={<PracticalNdtNewark />} />
                  <Route path="/practical-ndt-boston" element={<PracticalNdtBoston />} />
                  <Route path="/practical-ndt-providence" element={<PracticalNdtProvidence />} />
                  <Route path="/practical-ndt-hartford" element={<PracticalNdtHartford />} />
                  <Route path="/practical-ndt-portland-me" element={<PracticalNdtPortlandMe />} />
                  <Route path="/practical-ndt-morgantown" element={<PracticalNdtMorgantown />} />
                  <Route path="/practical-ndt-charleston-wv" element={<PracticalNdtCharlestonWv />} />
                  <Route path="/practical-ndt-atlanta" element={<PracticalNdtAtlanta />} />
                  <Route path="/practical-ndt-savannah" element={<PracticalNdtSavannah />} />
                  <Route path="/practical-ndt-augusta" element={<PracticalNdtAugusta />} />
                  <Route path="/practical-ndt-charlotte" element={<PracticalNdtCharlotte />} />
                  <Route path="/practical-ndt-wilmington-nc" element={<PracticalNdtWilmingtonNc />} />
                  <Route path="/practical-ndt-raleigh" element={<PracticalNdtRaleigh />} />
                  <Route path="/practical-ndt-charleston-sc" element={<PracticalNdtCharlestonSc />} />
                  <Route path="/practical-ndt-columbia-sc" element={<PracticalNdtColumbiaSc />} />
                  <Route path="/practical-ndt-norfolk" element={<PracticalNdtNorfolk />} />
                  <Route path="/practical-ndt-richmond" element={<PracticalNdtRichmond />} />
                  <Route path="/practical-ndt-newport-news" element={<PracticalNdtNewportNews />} />
                  <Route path="/practical-ndt-jacksonville" element={<PracticalNdtJacksonville />} />
                  <Route path="/practical-ndt-tampa" element={<PracticalNdtTampa />} />
                  <Route path="/practical-ndt-orlando" element={<PracticalNdtOrlando />} />
                  <Route path="/practical-ndt-miami" element={<PracticalNdtMiami />} />
                  <Route path="/practical-ndt-pensacola" element={<PracticalNdtPensacola />} />
                  <Route path="/practical-ndt-mobile" element={<PracticalNdtMobile />} />
                  <Route path="/practical-ndt-birmingham" element={<PracticalNdtBirmingham />} />
                  <Route path="/practical-ndt-huntsville" element={<PracticalNdtHuntsville />} />
                  <Route path="/practical-ndt-nashville" element={<PracticalNdtNashville />} />
                  <Route path="/practical-ndt-memphis" element={<PracticalNdtMemphis />} />
                  <Route path="/practical-ndt-knoxville" element={<PracticalNdtKnoxville />} />
                  <Route path="/practical-ndt-chattanooga" element={<PracticalNdtChattanooga />} />
                  <Route path="/practical-ndt-jackson-ms" element={<PracticalNdtJacksonMs />} />
                  <Route path="/practical-ndt-pascagoula" element={<PracticalNdtPascagoula />} />
                  <Route path="/practical-ndt-little-rock" element={<PracticalNdtLittleRock />} />
                  <Route path="/practical-ndt-louisville" element={<PracticalNdtLouisville />} />
                  <Route path="/practical-ndt-lexington" element={<PracticalNdtLexington />} />
                  <Route path="/practical-ndt-anchorage-refining" element={<PracticalNdtAnchorageRefining />} />
                  <Route path="/practical-ndt-honolulu" element={<PracticalNdtHonolulu />} />
                  <Route path="/practical-ndt-vancouver" element={<PracticalNdtVancouver />} />
                  <Route path="/practical-ndt-kamloops" element={<PracticalNdtKamloops />} />
                  <Route path="/practical-ndt-prince-george" element={<PracticalNdtPrinceGeorge />} />
                  <Route path="/practical-ndt-winnipeg" element={<PracticalNdtWinnipeg />} />
                  <Route path="/practical-ndt-regina" element={<PracticalNdtRegina />} />
                  <Route path="/practical-ndt-saskatoon" element={<PracticalNdtSaskatoon />} />
                  <Route path="/practical-ndt-fort-mcmurray" element={<PracticalNdtFortMcmurray />} />
                  <Route path="/practical-ndt-red-deer" element={<PracticalNdtRedDeer />} />
                  <Route path="/practical-ndt-lethbridge" element={<PracticalNdtLethbridge />} />
                  <Route path="/practical-ndt-sarnia" element={<PracticalNdtSarnia />} />
                  <Route path="/practical-ndt-hamilton-on" element={<PracticalNdtHamiltonOn />} />
                  <Route path="/practical-ndt-windsor-on" element={<PracticalNdtWindsorOn />} />
                  <Route path="/practical-ndt-sudbury" element={<PracticalNdtSudbury />} />
                  <Route path="/practical-ndt-ottawa" element={<PracticalNdtOttawa />} />
                  <Route path="/practical-ndt-kitchener" element={<PracticalNdtKitchener />} />
                  <Route path="/practical-ndt-montreal" element={<PracticalNdtMontreal />} />
                  <Route path="/practical-ndt-quebec-city" element={<PracticalNdtQuebecCity />} />
                  <Route path="/practical-ndt-saguenay" element={<PracticalNdtSaguenay />} />
                  <Route path="/practical-ndt-halifax" element={<PracticalNdtHalifax />} />
                  <Route path="/practical-ndt-saint-john" element={<PracticalNdtSaintJohn />} />
                  <Route path="/practical-ndt-st-johns-nl" element={<PracticalNdtStJohnsNl />} />
                  <Route path="/practical-ndt-monterrey" element={<PracticalNdtMonterrey />} />
                  <Route path="/practical-ndt-tampico" element={<PracticalNdtTampico />} />
                  <Route path="/practical-ndt-reynosa" element={<PracticalNdtReynosa />} />
                  <Route path="/practical-ndt-veracruz" element={<PracticalNdtVeracruz />} />
                  <Route path="/practical-ndt-ciudad-del-carmen" element={<PracticalNdtCiudadDelCarmen />} />
                  <Route path="/practical-ndt-coatzacoalcos" element={<PracticalNdtCoatzacoalcos />} />
                  <Route path="/practical-ndt-saltillo" element={<PracticalNdtSaltillo />} />
                  <Route path="/practical-ndt-chihuahua" element={<PracticalNdtChihuahua />} />
                  <Route path="/practical-ndt-tijuana" element={<PracticalNdtTijuana />} />
                  <Route path="/practical-ndt-queretaro" element={<PracticalNdtQueretaro />} />
                  <Route path="/practical-ndt-laredo" element={<PracticalNdtLaredo />} />
                  <Route path="/practical-ndt-brownsville" element={<PracticalNdtBrownsville />} />
                  <Route path="/practical-ndt-el-paso" element={<PracticalNdtElPaso />} />
                  <Route path="/practical-ndt-waco" element={<PracticalNdtWaco />} />
                  <Route path="/practical-ndt-college-station" element={<PracticalNdtCollegeStation />} />
                  <Route path="/practical-ndt-conroe" element={<PracticalNdtConroe />} />
                  <Route path="/practical-ndt-pasadena-tx" element={<PracticalNdtPasadenaTx />} />
                  <Route path="/practical-ndt-deer-park" element={<PracticalNdtDeerPark />} />
                  <Route path="/practical-ndt-baytown" element={<PracticalNdtBaytown />} />
                  <Route path="/practical-ndt-sugar-land" element={<PracticalNdtSugarLand />} />
                  <Route path="/practical-ndt-colorado-springs" element={<PracticalNdtColoradoSprings />} />
                  <Route path="/practical-ndt-pueblo" element={<PracticalNdtPueblo />} />
                  <Route path="/practical-ndt-grand-junction" element={<PracticalNdtGrandJunction />} />
                  <Route path="/practical-ndt-idaho-falls" element={<PracticalNdtIdahoFalls />} />
                  <Route path="/practical-ndt-boise" element={<PracticalNdtBoise />} />
                  <Route path="/practical-ndt-spokane" element={<PracticalNdtSpokane />} />
                  <Route path="/practical-ndt-richland" element={<PracticalNdtRichland />} />
                  <Route path="/practical-ndt-eugene" element={<PracticalNdtEugene />} />
                  <Route path="/practical-ndt-stockton" element={<PracticalNdtStockton />} />
                  <Route path="/practical-ndt-santa-barbara" element={<PracticalNdtSantaBarbara />} />
                  <Route path="/practical-ndt-palm-springs" element={<PracticalNdtPalmSprings />} />
                  <Route path="/practical-ndt-rochester-mn" element={<PracticalNdtRochesterMn />} />
                  <Route path="/practical-ndt-davenport" element={<PracticalNdtDavenport />} />
                  <Route path="/practical-ndt-topeka" element={<PracticalNdtTopeka />} />
                  <Route path="/practical-ndt-catoosa" element={<PracticalNdtCatoosa />} />
                  <Route path="/practical-ndt-lawton" element={<PracticalNdtLawton />} />
                  <Route path="/practical-ndt-fort-worth" element={<PracticalNdtFortWorth />} />
                  <Route path="/practical-ndt-wichita-falls" element={<PracticalNdtWichitaFalls />} />
                  <Route path="/practical-ndt-beaumont-port" element={<PracticalNdtBeaumontPort />} />
                  <Route path="/practical-ndt-orange-tx" element={<PracticalNdtOrangeTx />} />
                  <Route path="/practical-ndt-new-iberia" element={<PracticalNdtNewIberia />} />
                  <Route path="/practical-ndt-morgan-city" element={<PracticalNdtMorganCity />} />
                  <Route path="/practical-ndt-gulfport" element={<PracticalNdtGulfport />} />
                  <Route path="/practical-ndt-biloxi" element={<PracticalNdtBiloxi />} />
                  <Route path="/practical-ndt-groton" element={<PracticalNdtGroton />} />
                  <Route path="/practical-ndt-bath-me" element={<PracticalNdtBathMe />} />
                  <Route path="/practical-ndt-pittsfield" element={<PracticalNdtPittsfield />} />
                  <Route path="/practical-ndt-wilmington-de" element={<PracticalNdtWilmingtonDe />} />
                  <Route path="/practical-ndt-trenton" element={<PracticalNdtTrenton />} />
                  <Route path="/practical-ndt-scranton" element={<PracticalNdtScranton />} />
                  <Route path="/practical-ndt-johnstown" element={<PracticalNdtJohnstown />} />
                  <Route path="/practical-ndt-columbus" element={<PracticalNdtColumbus />} />
                  <Route path="/practical-ndt-dayton" element={<PracticalNdtDayton />} />
                  <Route path="/practical-ndt-canton" element={<PracticalNdtCanton />} />
                  <Route path="/practical-ndt-south-bend" element={<PracticalNdtSouthBend />} />
                  <Route path="/practical-ndt-evansville" element={<PracticalNdtEvansville />} />
                  <Route path="/practical-ndt-grand-rapids" element={<PracticalNdtGrandRapids />} />
                  <Route path="/practical-ndt-saginaw" element={<PracticalNdtSaginaw />} />
                  <Route path="/practical-ndt-rockford" element={<PracticalNdtRockford />} />
                  <Route path="/practical-ndt-decatur" element={<PracticalNdtDecatur />} />
                  <Route path="/practical-ndt-manitowoc" element={<PracticalNdtManitowoc />} />
                  <Route path="/practical-ndt-la-crosse" element={<PracticalNdtLaCrosse />} />
                  <Route path="/practical-ndt-sioux-falls" element={<PracticalNdtSiouxFalls />} />
                  <Route path="/practical-ndt-fargo" element={<PracticalNdtFargo />} />
                  <Route path="/practical-ndt-anchorage-north-slope" element={<PracticalNdtAnchorageNorthSlope />} />
                  <Route path="/practical-ndt-vernal" element={<PracticalNdtVernal />} />
                  <Route path="/practical-ndt-farmington-nm" element={<PracticalNdtFarmingtonNm />} />
                  <Route path="/practical-ndt-hobbs" element={<PracticalNdtHobbs />} />
                  <Route path="/practical-ndt-carlsbad-nm" element={<PracticalNdtCarlsbadNm />} />
                  <Route path="/practical-ndt-huntington-wv" element={<PracticalNdtHuntingtonWv />} />
                  <Route path="/practical-ndt-parkersburg" element={<PracticalNdtParkersburg />} />
                  <Route path="/practical-ndt-lancaster-pa" element={<PracticalNdtLancasterPa />} />
                  <Route path="/practical-ndt-allentown" element={<PracticalNdtAllentown />} />
                  <Route path="/practical-ndt-texas" element={<PracticalNdtTexas />} />
                  <Route path="/practical-ndt-alberta" element={<PracticalNdtAlberta />} />
                  <Route path="/practical-ndt-colorado" element={<PracticalNdtColorado />} />
                  <Route path="/practical-ndt-pennsylvania" element={<PracticalNdtPennsylvania />} />
                  <Route path="/practical-ndt-louisiana" element={<PracticalNdtLouisiana />} />
                  <Route path="/practical-ndt-oklahoma" element={<PracticalNdtOklahoma />} />
                  <Route path="/practical-ndt-ontario" element={<PracticalNdtOntario />} />
                  <Route path="/practical-ndt-california" element={<PracticalNdtCalifornia />} />
                  <Route path="/practical-ndt-north-dakota" element={<PracticalNdtNorthDakota />} />
                  <Route path="/practical-ndt-new-mexico" element={<PracticalNdtNewMexico />} />
                  <Route path="/practical-ndt-washington" element={<PracticalNdtWashington />} />
                  <Route path="/practical-ndt-alaska" element={<PracticalNdtAlaska />} />
                  <Route path="/practical-ndt-illinois" element={<PracticalNdtIllinois />} />
                  <Route path="/practical-ndt-michigan" element={<PracticalNdtMichigan />} />
                  <Route path="/practical-ndt-ohio" element={<PracticalNdtOhio />} />
                  <Route path="/practical-ndt-indiana" element={<PracticalNdtIndiana />} />
                  <Route path="/practical-ndt-wisconsin" element={<PracticalNdtWisconsin />} />
                  <Route path="/practical-ndt-minnesota" element={<PracticalNdtMinnesota />} />
                  <Route path="/practical-ndt-new-york-state" element={<PracticalNdtNewYorkState />} />
                  <Route path="/practical-ndt-west-virginia" element={<PracticalNdtWestVirginia />} />
                  <Route path="/practical-ndt-georgia" element={<PracticalNdtGeorgia />} />
                  <Route path="/practical-ndt-north-carolina" element={<PracticalNdtNorthCarolina />} />
                  <Route path="/practical-ndt-virginia" element={<PracticalNdtVirginia />} />
                  <Route path="/practical-ndt-florida" element={<PracticalNdtFlorida />} />
                  <Route path="/practical-ndt-alabama" element={<PracticalNdtAlabama />} />
                  <Route path="/practical-ndt-tennessee" element={<PracticalNdtTennessee />} />
                  <Route path="/practical-ndt-mississippi" element={<PracticalNdtMississippi />} />
                  <Route path="/practical-ndt-british-columbia" element={<PracticalNdtBritishColumbia />} />
                  <Route path="/practical-ndt-quebec" element={<PracticalNdtQuebec />} />
                  <Route path="/practical-ndt-arkansas" element={<PracticalNdtArkansas />} />
                  <Route path="/practical-ndt-austin" element={<PracticalNdtAustin />} />
                  <Route path="/practical-ndt-connecticut" element={<PracticalNdtConnecticut />} />
                  <Route path="/practical-ndt-east-hartford" element={<PracticalNdtEastHartford />} />
                  <Route path="/practical-ndt-idaho" element={<PracticalNdtIdaho />} />
                  <Route path="/practical-ndt-kansas" element={<PracticalNdtKansas />} />
                  <Route path="/practical-ndt-martinez" element={<PracticalNdtMartinez />} />
                  <Route path="/practical-ndt-maryland" element={<PracticalNdtMaryland />} />
                  <Route path="/practical-ndt-missouri" element={<PracticalNdtMissouri />} />
                  <Route path="/practical-ndt-montana" element={<PracticalNdtMontana />} />
                  <Route path="/practical-ndt-new-jersey" element={<PracticalNdtNewJersey />} />
                  <Route path="/practical-ndt-oregon" element={<PracticalNdtOregon />} />
                  <Route path="/practical-ndt-san-jose" element={<PracticalNdtSanJose />} />
                  <Route path="/practical-ndt-south-carolina" element={<PracticalNdtSouthCarolina />} />
                  <Route path="/practical-ndt-springfield" element={<PracticalNdtSpringfield />} />
                  <Route path="/practical-ndt-wyoming" element={<PracticalNdtWyoming />} />
                  <Route path="/practical-ndt-ahmadi" element={<PracticalNdtAhmadi />} />
                  <Route path="/practical-ndt-aiken" element={<PracticalNdtAiken />} />
                  <Route path="/practical-ndt-arizona" element={<PracticalNdtArizona />} />
                  <Route path="/practical-ndt-basra" element={<PracticalNdtBasra />} />
                  <Route path="/practical-ndt-delaware" element={<PracticalNdtDelaware />} />
                  <Route path="/practical-ndt-duqm" element={<PracticalNdtDuqm />} />
                  <Route path="/practical-ndt-fujairah" element={<PracticalNdtFujairah />} />
                  <Route path="/practical-ndt-iowa" element={<PracticalNdtIowa />} />
                  <Route path="/practical-ndt-jebel-ali" element={<PracticalNdtJebelAli />} />
                  <Route path="/practical-ndt-jeddah" element={<PracticalNdtJeddah />} />
                  <Route path="/practical-ndt-jubail" element={<PracticalNdtJubail />} />
                  <Route path="/practical-ndt-kentucky" element={<PracticalNdtKentucky />} />
                  <Route path="/practical-ndt-khobar" element={<PracticalNdtKhobar />} />
                  <Route path="/practical-ndt-lynchburg" element={<PracticalNdtLynchburg />} />
                  <Route path="/practical-ndt-maine" element={<PracticalNdtMaine />} />
                  <Route path="/practical-ndt-manama" element={<PracticalNdtManama />} />
                  <Route path="/practical-ndt-massachusetts" element={<PracticalNdtMassachusetts />} />
                  <Route path="/practical-ndt-mesaieed" element={<PracticalNdtMesaieed />} />
                  <Route path="/practical-ndt-muscat" element={<PracticalNdtMuscat />} />
                  <Route path="/practical-ndt-nevada" element={<PracticalNdtNevada />} />
                  <Route path="/practical-ndt-new-hampshire" element={<PracticalNdtNewHampshire />} />
                  <Route path="/practical-ndt-north-charleston" element={<PracticalNdtNorthCharleston />} />
                  <Route path="/practical-ndt-rabigh" element={<PracticalNdtRabigh />} />
                  <Route path="/practical-ndt-ras-al-khaimah" element={<PracticalNdtRasAlKhaimah />} />
                  <Route path="/practical-ndt-ras-laffan" element={<PracticalNdtRasLaffan />} />
                  <Route path="/practical-ndt-ras-tanura" element={<PracticalNdtRasTanura />} />
                  <Route path="/practical-ndt-rhode-island" element={<PracticalNdtRhodeIsland />} />
                  <Route path="/practical-ndt-ruwais" element={<PracticalNdtRuwais />} />
                  <Route path="/practical-ndt-salalah" element={<PracticalNdtSalalah />} />
                  <Route path="/practical-ndt-sharjah" element={<PracticalNdtSharjah />} />
                  <Route path="/practical-ndt-sohar" element={<PracticalNdtSohar />} />
                  <Route path="/practical-ndt-south-dakota" element={<PracticalNdtSouthDakota />} />
                  <Route path="/practical-ndt-utah" element={<PracticalNdtUtah />} />
                  <Route path="/practical-ndt-washington-dc" element={<PracticalNdtWashingtonDc />} />
                  <Route path="/practical-ndt-yanbu" element={<PracticalNdtYanbu />} />
                  <Route path="/ndt-connect" element={<NDTConnect />} />
                  <Route path="/admin/login" element={<AdminLogin />} />
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/faq" element={<FAQPage />} />
                  <Route path="/ndt-methods" element={<NDTMethodsPage />} />
                  <Route path="/ndt-training-hyderabad" element={<HyderabadTraining />} />
                  <Route path="/blog/digital-twins-ndt-guide" element={<LazyRoute Component={DigitalTwinsNDTGuide} />} />
                  <Route path="/blog/digital-twins-oil-gas" element={<LazyRoute Component={DigitalTwinsOilGas} />} />
                  {/* Industry Landing Pages */}
                  <Route path="/ndt-for-oil-gas" element={<LazyRoute Component={NDTForOilGas} />} />
                  <Route path="/ndt-for-aerospace" element={<LazyRoute Component={NDTForAerospace} />} />
                  <Route path="/ndt-for-power-generation" element={<LazyRoute Component={NDTForPowerGeneration} />} />
                  <Route path="/ndt-software-for-power-generation" element={<LazyRoute Component={NDTSoftwareForPowerGeneration} />} />
                  <Route path="/best-ndt-reporting-software-2026" element={<LazyRoute Component={BestNDTReportingSoftware2026} />} />
                  {/* Blog Posts */}
                  <Route path="/blog/api-653-tank-inspection-guide" element={<LazyRoute Component={API653TankInspectionGuide} />} />
                  <Route path="/blog/ndt-career-guide" element={<LazyRoute Component={NDTCareerGuide} />} />
                  <Route path="/blog/ut-vs-rt-comparison" element={<LazyRoute Component={UTvsRTComparison} />} />
                  {/* New Blog Posts - High-Volume SEO Targets */}
                  <Route path="/blog/eddy-current-testing-complete-guide" element={<LazyRoute Component={EddyCurrentTestingGuide} />} />
                  <Route path="/blog/ultrasonic-testing-ultimate-guide" element={<LazyRoute Component={UltrasonicTestingGuide} />} />
                  <Route path="/blog/api-653-certification-complete-guide" element={<LazyRoute Component={API653CertificationGuide} />} />
                  <Route path="/blog/ndt-salary-guide-2026-global" element={<LazyRoute Component={NDTSalaryGuide2026} />} />
                  <Route path="/blog/rt-vs-ut-complete-comparison" element={<LazyRoute Component={RTvsUTComparison} />} />
                  {/* 2026-05-17 GSC-driven additive batch */}
                  <Route path="/blog/api-icp-pass-rates-510-vs-570-vs-653-2026" element={<LazyRoute Component={APIICPPassRates} />} />
                  <Route path="/blog/asnt-level-3-fees-2026-complete-pricing-table" element={<LazyRoute Component={ASNTLevel3Fees} />} />
                  <Route path="/blog/api-510-570-653-exam-schedule-2026" element={<LazyRoute Component={API5xxExamSchedule} />} />
                  <Route path="/blog/api-510-body-of-knowledge-2026-changes-explained" element={<LazyRoute Component={API510BoK2026} />} />
                  <Route path="/blog/cwi-exam-cost-2026-total-investment-calculator" element={<LazyRoute Component={CWICostCalculator} />} />
                  <Route path="/blog/cwi-pass-rate-by-part-a-b-c-breakdown" element={<LazyRoute Component={CWIPassRateBreakdown} />} />
                  <Route path="/blog/mfl-pipeline-inspection-cost-vendors-when-to-use-vs-ut" element={<LazyRoute Component={MFLPipelineGuide} />} />
                  <Route path="/blog/paut-technician-salary-2026-region-cert-industry" element={<LazyRoute Component={PAUTTechnicianSalary} />} />
                  <Route path="/blog/api-570-inspector-salary-2026-by-region-experience" element={<LazyRoute Component={API570InspectorSalary} />} />
                  <Route path="/blog/ndt-inspection-cost-2026-by-method-pricing-matrix" element={<LazyRoute Component={NDTInspectionCostMatrix} />} />
                  <Route path="/blog/api-653-current-edition-2026-vs-bok-window-explained" element={<LazyRoute Component={API653EditionExplained} />} />
                  <Route path="/blog/iso-9712-vs-asnt-decision-flowchart-which-cert-by-country" element={<LazyRoute Component={ISO9712VsASNTDecision} />} />
                  {/* === Blog expansion 2026-05-23 — ERP + Digital Twin SEO posts === */}
                  <Route path="/blog/best-erp-software-malaysia-construction-oil-gas-2026" element={<LazyRoute Component={BlogERPMalaysiaConstruction} />} />
                  <Route path="/blog/best-erp-software-singapore-construction-2026" element={<LazyRoute Component={BlogERPSingaporeConstruction} />} />
                  <Route path="/blog/erp-software-london-affordable-uk-2026" element={<LazyRoute Component={BlogERPLondonAberdeenUK} />} />
                  <Route path="/blog/welding-fabrication-erp-software-guide-2026" element={<LazyRoute Component={BlogWeldingFabricationERP} />} />
                  <Route path="/blog/digital-twin-platform-roi-calculator-examples-2026" element={<LazyRoute Component={BlogDTROICalculatorExamples} />} />
                  <Route path="/blog/digital-twin-platform-api-access-integration-guide" element={<LazyRoute Component={BlogDTAPIIntegrationGuide} />} />
                  <Route path="/blog/asset-integrity-digital-twin-guide-2026" element={<LazyRoute Component={BlogAssetIntegrityDTGuide} />} />
                  <Route path="/blog/ai-predictive-maintenance-digital-twins-aviation-ndt" element={<LazyRoute Component={BlogAIPredictiveAviationNDT} />} />
                  <Route path="/blog/digital-twin-corrosion-monitoring-vendors-comparison" element={<LazyRoute Component={BlogDTCorrosionVendorsComparison} />} />
                  <Route path="/blog/digital-twin-implementation-roadmap-oil-gas-2026" element={<LazyRoute Component={BlogDTImplementationRoadmapOilGas} />} />
                  <Route path="/blog/affordable-erp-alternative-sap-oracle-netsuite-comparison" element={<LazyRoute Component={BlogAffordableERPAlternative} />} />
                  <Route path="/blog/atlantis-erp-vs-sap-vs-netsuite-comparison-2026" element={<LazyRoute Component={BlogOdooVsSAPVsNetSuite} />} />
                  <Route path="/blog/crm-for-ndt-inspection-companies-guide" element={<LazyRoute Component={BlogCRMForNDTInspectionGuide} />} />
                  <Route path="/blog/email-marketing-for-engineering-services-companies" element={<LazyRoute Component={BlogEmailMarketingEngineeringServices} />} />
                  {/* === End blog expansion 2026-05-23 === */}
                  {/* Certification Pages */}
                  <Route path="/api-510-certification" element={<LazyRoute Component={API510Certification} />} />
                  <Route path="/api-570-certification" element={<LazyRoute Component={API570Certification} />} />
                  <Route path="/api-653-certification" element={<LazyRoute Component={API653Certification} />} />
                  <Route path="/asnt-certification" element={<LazyRoute Component={ASNTCertification} />} />
                  <Route path="/snt-tc-1a-certification" element={<LazyRoute Component={SntTc1aCertification} />} />
                  <Route path="/ai-ndt-defect-detection" element={<LazyRoute Component={AiNdtDefectDetection} />} />
                  {/* === training method course pages 2026-08-07 === */}
                  <Route path="/asnt-level-2-ut-online-course" element={<LazyRoute Component={AsntLevel2UtOnlineCourse} />} />
                  <Route path="/paut-level-2-training-course" element={<LazyRoute Component={PautLevel2TrainingCourse} />} />
                  <Route path="/tofd-training-certification-course" element={<LazyRoute Component={TofdTrainingCertificationCourse} />} />
                  <Route path="/eddy-current-testing-level-2-course" element={<LazyRoute Component={EddyCurrentTestingLevel2Course} />} />
                  <Route path="/radiographic-testing-level-2-course" element={<LazyRoute Component={RadiographicTestingLevel2Course} />} />
                  <Route path="/magnetic-particle-testing-certification-course" element={<LazyRoute Component={MagneticParticleTestingCertificationCourse} />} />
                  <Route path="/liquid-penetrant-testing-level-1-course" element={<LazyRoute Component={LiquidPenetrantTestingLevel1Course} />} />
                  <Route path="/ndt-level-2-recertification-course" element={<LazyRoute Component={NdtLevel2RecertificationCourse} />} />
                  {/* === End training method course pages 2026-08-07 === */}
                  {/* Standards Reference Hub (2026-05) */}
                  <Route path="/standards" element={<LazyRoute Component={StandardsHub} />} />
                  <Route path="/standards/:slug" element={<LazyRoute Component={StandardDetail} />} />
                  {/* 2026-10-12 standards explainers: DepthPage records in src/data/standards-explainers-2026-10.json (scripts/build-depth-pages.mjs --data-out) */}
                  <Route path="/standards/asme-b31-3-minimum-distance-between-welds" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-pt-mt-acceptance-criteria" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-653-shell-minimum-thickness" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-1104-vs-aws-d1-1" element={<LazyRoute Component={DepthPage} />} />
                  {/* 2026-11-23 §85: NDT acceptance criteria by asset and code (same DepthPage records file) */}
                  <Route path="/standards/api-650-weld-acceptance-criteria" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-b31-1-acceptance-criteria" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-b31-3-acceptance-criteria" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-section-i-acceptance-criteria" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-section-viii-acceptance-criteria" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/aws-d1-5-bridge-weld-acceptance-criteria" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/casting-ndt-acceptance-criteria" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/ndt-acceptance-criteria-by-code" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/rt-acceptance-criteria-by-code" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/ut-acceptance-criteria-by-code" element={<LazyRoute Component={DepthPage} />} />
                  {/* 2026-05 SEO additions — service, comparison, regional India */}
                  <Route path="/services/mfl-pipeline-inspection" element={<LazyRoute Component={MflPipelineInspection} />} />
                  <Route path="/compare/asnt-vs-pcn" element={<LazyRoute Component={CompareAsntVsPcn} />} />
                  <Route path="/compare/api-510-vs-api-570" element={<LazyRoute Component={CompareApi510VsApi570} />} />
                  <Route path="/compare/ndt-consulting-vs-in-house" element={<LazyRoute Component={CompareConsultingVsInHouse} />} />
                  <Route path="/api-510-india" element={<LazyRoute Component={Api510India} />} />
                  <Route path="/api-570-india" element={<LazyRoute Component={Api570India} />} />
                  <Route path="/api-653-india" element={<LazyRoute Component={Api653India} />} />
                  {/* ECT Tube Inspection */}
                  <Route path="/eddy-current-tube-inspection" element={<LazyRoute Component={EddyCurrentTubeInspection} />} />
                  {/* Advanced NDT Method Pages */}
                  <Route path="/guided-wave-testing" element={<LazyRoute Component={GuidedWaveTesting} />} />
                  <Route path="/weld-inspection" element={<LazyRoute Component={WeldInspection} />} />
                  <Route path="/acoustic-emission-testing" element={<LazyRoute Component={AcousticEmissionTesting} />} />
                  <Route path="/magnetic-flux-leakage-testing" element={<LazyRoute Component={MagneticFluxLeakageTesting} />} />
                  <Route path="/ndt-technician-salary" element={<LazyRoute Component={NDTTechnicianSalary} />} />
                  <Route path="/ndt-level-1-salary" element={<LazyRoute Component={NdtLevel1Salary} />} />
                  <Route path="/ndt-level-2-salary" element={<LazyRoute Component={NdtLevel2Salary} />} />
                  <Route path="/ndt-level-3-salary" element={<LazyRoute Component={NdtLevel3Salary} />} />
                  <Route path="/ndt-inspector-salary" element={<LazyRoute Component={NdtInspectorSalary} />} />
                  <Route path="/ndt-training-near-me" element={<LazyRoute Component={NdtTrainingNearMe} />} />
                  <Route path="/snt-tc-1a-employer-certification-program" element={<LazyRoute Component={SntTc1aEmployerProgram} />} />
                  <Route path="/authors/anoop-rayavarapu" element={<LazyRoute Component={AuthorAnoopRayavarapu} />} />
                  {/* Phase 2 depth pages — generated list, keep in step with
                      scripts/depth-pages-routes.txt after each builder run. */}
                  <Route path="/ndt-written-practice-development" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/snt-tc-1a-training-certification" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-idaho-falls" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-groton" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-lake-charles" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-kochi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-chicago" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-deer-park" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-marseille" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-jacksonville" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-fort-mcmurray" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-midland" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-glasgow" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-doha" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-galveston" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-baton-rouge" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-mesaieed" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-calgary" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-indianapolis" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-jurong-island" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-gdansk" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-halifax" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-jubail" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-genoa" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-jebel-ali" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-darwin" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-beaumont" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-london" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-minneapolis" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-kansas-city" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-edinburgh" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-detroit" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-boston" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-charlotte" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-brisbane" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-delhi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-miami" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-bath-maine" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-dallas" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-mexico-city" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-edmonton" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-newport-news" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-corpus-christi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-fort-worth" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-madrid" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-melbourne" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-bergen" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-khobar" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-hamburg" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-louisville" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-huntsville" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-lagos" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-baytown" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-christchurch" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-gladstone" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-newcastle" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-mobile" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-cleveland" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-fujairah" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-manama" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-khurais" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-east-hartford" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-denver" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-los-angeles" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-new-york" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-kuwait" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-cincinnati" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-karratha" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-hyderabad" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-al-zour" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-antwerp" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-aberdeen" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-anchorage" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-abqaiq" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-auckland" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-aiken" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-atlanta" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-bangalore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-bakersfield" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-antofagasta" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-basrah" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-baltimore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-austin" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-billings" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-574" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-infrastructure" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-refining" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-577" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-istanbul" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-578" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-b31-4" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-steel-metals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-dammam" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/astm-e164" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-584" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/astm-e2700" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/nbic-nb-23" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/nace-sp0188" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-section-viii-div-1" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-visakhapatnam" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-power-generation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-ahmedabad" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-pipeline" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-busan" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-vadodara" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-chennai" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-shipbuilding" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-pune" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-offshore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-dalian" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-mumbai" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-maritime" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-b31-1" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-wuxi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-fabrication" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-coimbatore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-petrochemical" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-b31-8" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-tianjin" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-mining" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-575" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-ulsan" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-tank-terminals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-brescia" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-section-ix" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-shanghai" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-nuclear" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-section-v-article-10" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-kolkata" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-lng" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/asme-section-xi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-ningbo" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-audit-support-aerospace" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-barcelona" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-583" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-bilbao" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-rotterdam" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-936" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-dubai" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-1163" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-abu-dhabi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-katowice" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/standards/api-651" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-houston" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/third-party-inspection-monterrey" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-steel-metals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-freeport-texas" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-freeport-texas" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-new-orleans" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-power-generation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-power-generation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-pulp-paper" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-pulp-paper" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-deer-park" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-deer-park" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-mining-minerals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-mining-minerals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-chemical-manufacturing" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-corpus-christi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-corpus-christi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-baytown" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-baytown" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-steel-metals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-houston" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-petrochemical" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-petrochemical" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-nuclear-power" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-pasadena-texas" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-pasadena-texas" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-baton-rouge" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-baton-rouge" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-chemical-manufacturing" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-refining" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-refining" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-houston" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-oil-sands" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-oil-sands" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-new-orleans" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-beaumont" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-lng" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-lng" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-lake-charles" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-lake-charles" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-upstream-offshore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-upstream-offshore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-port-arthur" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-port-arthur" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-aerospace" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-aerospace" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-tulsa" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-fabrication-shops" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-midland-texas" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-level-iii-midland-texas" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ultrasonic-testing-procedure-development-tank-terminals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/written-practice-for-tank-terminals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-of-record-odessa" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/certification-requirements-baton-rouge" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/oil-gas-ndt-training-baton-rouge" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-corpus-christi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/certification-requirements-texas-city" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/oil-gas-ndt-training-texas-city" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-pasadena-texas" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-texas-city" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-training-for-fabrication" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-training-for-marine" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/certification-requirements-port-arthur" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/oil-gas-ndt-training-port-arthur" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-baytown" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-training-for-infrastructure" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/certification-requirements-baytown" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/certification-requirements-tulsa" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/oil-gas-ndt-training-tulsa" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-oklahoma-city" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/oil-gas-ndt-training-houston" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-baton-rouge" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-training-for-pipeline" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-training-for-aerospace" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/certification-requirements-corpus-christi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/oil-gas-ndt-training-corpus-christi" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/radiographic-testing-training-for-pipeline" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/certification-requirements-oklahoma-city" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/oil-gas-ndt-training-oklahoma-city" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-tulsa" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/radiographic-testing-training-for-oil-gas" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/certification-requirements-lake-charles" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/oil-gas-ndt-training-lake-charles" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-port-arthur" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-beaumont" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-training-for-power-generation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/certification-requirements-beaumont" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-houston" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-training-for-oil-gas" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/certification-requirements-houston" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/oil-gas-ndt-training-salt-lake-city" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ultrasonic-testing-level-i-wichita" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/radiographic-testing-training-for-manufacturing" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-ndt-service-providers" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-chemical-manufacturing" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-lng" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-upstream-offshore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-oil-sands" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-chemical-manufacturing" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-infrastructure-bridges" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-ndt-service-providers" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-oil-sands" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-power-generation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-nuclear-power" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-water-wastewater" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-food-beverage" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-pharmaceutical" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-pharmaceutical" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-fertilizer-ammonia" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-cement-lime" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-marine-shipyard" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-fabrication-shops" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-water-wastewater" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-food-beverage" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-fertilizer-ammonia" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-cement-lime" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-infrastructure-bridges" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-lng" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-upstream-offshore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-pulp-paper" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-mining-minerals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/cml-tml-registry-for-steel-metals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-mining-minerals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-steel-metals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-power-generation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-nuclear-power" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-pulp-paper" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-marine-shipyard" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/thickness-history-for-fabrication-shops" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-upstream-offshore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-oil-sands" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-power-generation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-chemical-manufacturing" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-lng" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-lng" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-upstream-offshore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-cement-lime" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-infrastructure-bridges" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-ndt-service-providers" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-steel-metals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-marine-shipyard" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-fabrication-shops" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-water-wastewater" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-oil-sands" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-power-generation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-nuclear-power" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-nuclear-power" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-pulp-paper" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-mining-minerals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-marine-shipyard" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-fabrication-shops" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-water-wastewater" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-food-beverage" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-food-beverage" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-pharmaceutical" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/corrosion-rate-calculation-for-fertilizer-ammonia" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-pharmaceutical" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-fertilizer-ammonia" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-cement-lime" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-infrastructure-bridges" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-ndt-service-providers" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-refining" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-chemical-manufacturing" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-pulp-paper" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-mining-minerals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/remaining-life-intervals-for-steel-metals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-power-generation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-nuclear-power" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-pulp-paper" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-water-wastewater" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-food-beverage" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-pharmaceutical" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-petrochemical" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-chemical-manufacturing" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-mining-minerals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-steel-metals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-aerospace" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-upstream-offshore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-power-generation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-lng" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-upstream-offshore" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-for-oil-sands" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-steel-metals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-aerospace" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-marine-shipyard" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-fabrication-shops" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-tank-terminals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-water-wastewater" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-nuclear-power" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-pulp-paper" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/deficiency-tracking-for-mining-minerals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/asnt-level-iii-consulting-houston" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/api-653-tank-inspection-baton-rouge" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection-data-management-system" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/mechanical-integrity-software" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/should-we-mandate-api-510-570-653-portfolio-policy" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/asnt-level-ii-vs-code-inspector-certification" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/api-icp-exam-delivery-changes-proproctor" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/rt-vs-ut-weld-inspection" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/paut-vs-rt-when-phased-array-replaces-radiography" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/pcn-vs-asnt-certification-difference" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/api-936-vs-api-653-first-inspection-certification" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/welder-to-pressure-vessel-inspector-no-degree" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/api-653-tank-inspection-intervals-explained" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/how-much-do-ndt-technicians-make" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/code-inspector-vs-cwi-salary-gulf-coast" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/api-510-certification-worth-it-2026" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/iacs-service-supplier-approval" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/utm-operator-qualification-class-approval" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/navsea-ndt-requirements-shipyard" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/faa-part-145-repair-station-ndt" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/nqa-1-nuclear-supplier-ndt-program" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/aar-m-1003-ndt-tank-car-facility" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/petrochemical-ndt-consulting-baton-rouge" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/pipeline-ndt-consulting-tulsa" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/rail-ndt-consulting-chicago" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/aerospace-ndt-consulting-wichita" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/aerospace-ndt-consulting-fort-worth" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/aerospace-ndt-consulting-huntsville" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/nuclear-ndt-consulting-charlotte" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/nuclear-ndt-consulting-pittsburgh" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/power-generation-ndt-consulting-chattanooga" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/maritime-ndt-consulting-jacksonville" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/maritime-ndt-consulting-tampa" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/maritime-ndt-consulting-norfolk" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/maritime-ndt-consulting-houston" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/maritime-ndt-consulting-new-orleans" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/maritime-ndt-consulting-mobile" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/maritime-ndt-consulting-seattle" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/maritime-ndt-consulting-san-diego" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/maritime-ndt-consulting-pascagoula" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/maritime-ndt-training-gulf-coast" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/maritime-ndt-training-hampton-roads" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/maritime-ndt-training-pacific-northwest" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/enhanced-survey-programme-thickness-measurement" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/hull-thickness-gauging-technician-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ndt-for-maritime-structures-overview" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/ndt-for-ship-special-survey-drydocking" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/tank-and-ballast-space-inspection-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/training/weld-inspection-shipbuilding-repair" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/esp-survey-readiness-consulting" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ship-repair-yard-ndt-program" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/offshore-wind-ndt-consulting-us" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/how-to-write-an-ndt-written-practice" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/outsourced-vs-in-house-ndt-level-3" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/ndt-audit-findings-most-common" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/ndt-report-format-what-clients-reject" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/choosing-an-ndt-service-provider-checklist" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/ndt-inspection-report-turnaround-time" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/digital-twins/thickness-trending-on-asset-geometry" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/digital-twins/turnaround-planning-scaffolding-access" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/digital-twins/rbi-visualisation-damage-mechanism-mapping" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/compliance-tracking-software-inspection-companies" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/audit-preparation-software-inspection-firms" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/field-data-capture-offline-inspection" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/inspection-software-build-vs-buy" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/ndt-certification-expiry-tracking-methods" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/what-auditors-ask-inspection-companies" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/digital-twin-vs-3d-scan-vs-point-cloud" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/ndt-data-management-best-practices" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/us-refinery-turnaround-inspection-planning" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/3d-scanning/lidar-scanning-refinery-turnaround-us" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/3d-scanning/drone-lidar-inspection-tanks-stacks-flares" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/3d-scanning/as-built-documentation-brownfield-revamp" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/3d-scanning/laser-scanning-vs-photogrammetry-industrial" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/3d-scanning/point-cloud-to-cad-as-built-deliverables" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/3d-scanning/scan-accuracy-tolerance-industrial-plant" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-program-for-a-startup-inspection-company" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-level-iii-succession-planning" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/multi-site-ndt-program-harmonisation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-procedure-qualification-demonstration" element={<LazyRoute Component={DepthPage} />} />
                  {/* 2026-11-06 owner: Level III documentation services (depth pages) */}
                  <Route path="/consulting/ndt-level-iii-documentation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-vision-examination-records" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-training-records-and-certificates" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-experience-logs" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/project-specific-ndt-procedures" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-bridging-documents" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-risk-assessments" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-audit-documentation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/custom-ndt-documents" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-examination-question-bank-development" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/level-iii-method-scope-limitations" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation" element={<LazyRoute Component={ReportValidationSection} />} /> {/* 2026-11-23 hub on the service-section template (src/pages/ReportValidationSection.tsx) */}
                  <Route path="/report-validation/:slug" element={<LazyRoute Component={ReportValidationSection} />} /> {/* 2026-11-23 industry, method, digital and city pages; the older guides keep their explicit routes */}
                  <Route path="/report-validation/what-makes-an-ndt-report-defensible" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/third-party-review-vs-re-inspection" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/client-rejected-our-ndt-report" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/inspection-records-in-dispute-and-litigation" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/due-diligence-inspection-record-review" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/ultrasonic-thickness-report-review" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/phased-array-data-review-paut" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/radiographic-film-and-digital-interpretation-review" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/asnt-level-iii-vs-api-qute-ultrasonic-scopes" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/api-510-vs-nbic-commissioned-inspector" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/api-510-vs-ampp-cip-offshore-prequalification" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/inspector-certifications-operators-require-2026" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/api-510-570-653-report-review" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/nadcap-aerospace-ndt-report-review" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/api-510-inspection-intervals-sour-wet-h2s-service" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/api-653-tank-settlement-measurement-acceptance" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/atmospheric-storage-tank-external-inspection-intervals" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/3d-scanning/point-cloud-file-formats-e57-las-rcp" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/3d-scanning/scan-to-cad-modelling-levels-lod" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/digital-twins/inspection-data-on-a-twin-what-it-changes" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-scheduling-crew-dispatch-software" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-job-costing-profitability" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/client-portal-inspection-reports" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/ut-level-1-practice-questions" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/asme-section-v-article-2-radiography-requirements" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/asme-section-v-article-7-magnetic-particle-requirements" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/asme-section-v-article-9-visual-examination-requirements" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/asme-b31-1-power-piping-ndt-requirements" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/aws-d1-1-ut-acceptance-criteria-explained" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/api-1104-weld-acceptance-criteria-pipeline" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/aboveground-storage-tank-inspection" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/pressure-vessel-inspection-services" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/piping-circuit-inspection-cml" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/phased-array-inspection-services" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/corrosion-under-insulation-inspection" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/inspection/weld-inspection-services-us" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/pipeline-girth-weld-report-review" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/tank-inspection-report-review" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/report-validation/insurance-claim-inspection-evidence" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/ndt-inspection-management-software" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/tools/inspector-certification-tracking-template" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/tools/equipment-calibration-due-date-tracker" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/tools/ndt-report-completeness-checklist" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/inspection-reporting-software-code-templates" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/calibration-laboratory-management-software" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/pressure-equipment-integrity-software" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/software-for-pipeline-inspection-companies-us" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/software-for-aerospace-ndt-suppliers-us" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/software-for-tank-inspection-companies-us" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/software-for-refinery-petrochemical-inspection-us" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/compliance/*" element={<LazyRoute Component={CompliancePage} />} />
                  <Route path="/erp/ndt-software-quickbooks-integration" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/ndt-equipment-calibration-tracking-software" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/ndt-personnel-certification-tracking" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/snt-tc-1a-for-aerospace-ndt" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/ndt-ojt-hours-log-requirements" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/compare/aws-cwi-vs-api-577-vs-asnt-level-ii" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/interim-ndt-level-3" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-program-audit-gap-assessment" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/osha-psm-mechanical-integrity-ndt" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/omniscan-data-to-inspection-report" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/floodlight-software-alternatives" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/agilendt-alternatives" element={<LazyRoute Component={SoftwareComparePage} />} />
                  <Route path="/drive-ndt-alternatives" element={<LazyRoute Component={SoftwareComparePage} />} />
                  <Route path="/zertify-alternatives" element={<LazyRoute Component={SoftwareComparePage} />} />
                  <Route path="/ndt-erp-vs-field-service-software" element={<LazyRoute Component={SoftwareComparePage} />} />
                  <Route path="/consulting/outside-ndt-level-3-can-and-cannot-do" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-level-3-resigned-what-to-do" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/digital-twins-ndt/ut-thickness-overlay" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/digital-twin-vs-idms" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/aerospace-ndt-certification-requirements" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/ndt-training-hours-requirements-by-method" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/ndt-software-rfp-requirements-checklist" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/iso-17020-software-for-ndt-inspection-bodies" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/ndt-reporting-software-vs-excel" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/offline-ndt-inspection-app" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/ndt-software-roi-calculator" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/erp/api-inspection-contractor-management-software" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/why-digital-twin-projects-fail" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/diconde-ndt-data-standards-digital-twin" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/deliver-twin-ready-ndt-data" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/nadcap-ac7114-audit-readiness" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/aerospace-responsible-level-iii" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/ndt-level-3-exam-oversight" element={<LazyRoute Component={DepthPage} />} />
                  {/* Industry consulting, rebuilt 2026-08-19. The first five of
                      these already existed and earned zero impressions between
                      them, because each was generic copy with the sector name
                      swapped in. Rebuilt on audit readiness and documentation
                      support, which the competitor audit found unserved. */}
                  <Route path="/consulting/nuclear-ndt-consulting" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/aerospace-ndt-consulting" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/aviation-ndt-consulting" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/maritime-ndt-consulting" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/offshore-ndt-consulting" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/oil-gas-ndt-consulting" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/petrochemical-ndt-consulting" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/consulting/energy-utilities-ndt-consulting" element={<LazyRoute Component={DepthPage} />} />
                  {/* Method x level matrix, 2026-08-19. The intersection the site
                      lacked: national pages existed per method and per level, but
                      "ut level 2 training" style queries had no page to land on. */}
                  <Route path="/ut-level-1-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/ut-level-2-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/rt-level-1-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/rt-level-2-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/et-level-1-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/et-level-2-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/mt-level-1-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/mt-level-2-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/pt-level-1-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/pt-level-2-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/vt-level-1-training" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/vt-level-2-training" element={<LazyRoute Component={DepthPage} />} />
                  {/* US industrial-corridor regions, 2026-08-19. Demand-mapped:
                      Pacific NW = Seattle aerospace (114 measured impressions),
                      Great Lakes = Detroit manufacturing (UT detroit at 112i). */}
                  <Route path="/ndt-training-pacific-northwest" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/ndt-training-southern-california" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/ndt-training-permian-basin" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/ndt-training-great-lakes" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/ndt-training-mid-atlantic" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/ndt-training-appalachia" element={<LazyRoute Component={DepthPage} />} />
                  {/* Blogs from validated research briefs, 2026-08-19. The Basic
                      exam guide is perishable — reference editions changed
                      1 Jan 2026, so every incumbent page is stale by definition. */}
                  <Route path="/blog/asnt-level-3-basic-exam-guide-2026" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/asnt-level-3-recertification-points" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/paut-level-2-certification-requirements" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/snt-tc-1a-written-practice-requirements" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/ndt-level-2-to-level-3-pathway" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/blog/welder-to-ndt-inspector-us-career-path-2026" element={<LazyRoute Component={DepthPage} />} />
                  <Route path="/ndt-methods-comparison" element={<LazyRoute Component={NDTMethodsComparison} />} />
                  <Route path="/ndt-certification-guide" element={<LazyRoute Component={NDTCertificationGuide} />} />
                  <Route path="/corrosion-mapping" element={<LazyRoute Component={CorrosionMapping} />} />
                  <Route path="/digital-twin-reporting" element={<LazyRoute Component={DigitalTwinReporting} />} />
                  <Route path="/corrosion-under-insulation" element={<LazyRoute Component={CorrosionUnderInsulation} />} />
                  {/* Programmatic SEO - Method + Location Pages */}
                  <Route path="/ultrasonic-testing-houston" element={<LazyRoute Component={UTHouston} />} />
                  <Route path="/ultrasonic-testing-denver" element={<LazyRoute Component={UTDenver} />} />
                  <Route path="/ultrasonic-testing-chicago" element={<LazyRoute Component={UTChicago} />} />
                  <Route path="/ultrasonic-testing-calgary" element={<LazyRoute Component={UTCalgary} />} />
                  <Route path="/ultrasonic-testing-norway" element={<LazyRoute Component={UTNorway} />} />
                  <Route path="/ultrasonic-testing-kuwait" element={<LazyRoute Component={UTKuwait} />} />
                  <Route path="/ultrasonic-testing-abu-dhabi" element={<LazyRoute Component={UTAbuDhabi} />} />
                  <Route path="/ultrasonic-testing-bangalore" element={<LazyRoute Component={UTBangalore} />} />
                  <Route path="/ultrasonic-testing-delhi" element={<LazyRoute Component={UTDelhi} />} />
                  <Route path="/ultrasonic-testing-mumbai" element={<LazyRoute Component={UTMumbai} />} />
                  <Route path="/ultrasonic-testing-qatar" element={<LazyRoute Component={UTQatar} />} />
                  <Route path="/radiographic-testing-dubai" element={<LazyRoute Component={RTDubai} />} />
                  <Route path="/radiographic-testing-houston" element={<LazyRoute Component={RTHouston} />} />
                  <Route path="/radiographic-testing-los-angeles" element={<LazyRoute Component={RTLosAngeles} />} />
                  <Route path="/radiographic-testing-saudi-arabia" element={<LazyRoute Component={RTSaudiArabia} />} />
                  <Route path="/radiographic-testing-qatar" element={<LazyRoute Component={RTQatar} />} />
                  <Route path="/radiographic-testing-kuwait" element={<LazyRoute Component={RTKuwait} />} />
                  <Route path="/radiographic-testing-mumbai" element={<LazyRoute Component={RTMumbai} />} />
                  <Route path="/radiographic-testing-chennai" element={<LazyRoute Component={RTChennai} />} />
                  <Route path="/radiographic-testing-uk" element={<LazyRoute Component={RTUK} />} />
                  <Route path="/radiographic-testing-new-orleans" element={<LazyRoute Component={RTNewOrleans} />} />
                  <Route path="/magnetic-particle-testing-saudi-arabia" element={<LazyRoute Component={MTSaudiArabia} />} />
                  <Route path="/magnetic-particle-testing-houston" element={<LazyRoute Component={MTHouston} />} />
                  <Route path="/magnetic-particle-testing-dubai" element={<LazyRoute Component={MTDubai} />} />
                  <Route path="/magnetic-particle-testing-mumbai" element={<LazyRoute Component={MTMumbai} />} />
                  <Route path="/magnetic-particle-testing-singapore" element={<LazyRoute Component={MTSingapore} />} />
                  <Route path="/penetrant-testing-los-angeles" element={<LazyRoute Component={PTLosAngeles} />} />
                  <Route path="/penetrant-testing-houston" element={<LazyRoute Component={PTHouston} />} />
                  <Route path="/penetrant-testing-dubai" element={<LazyRoute Component={PTDubai} />} />
                  <Route path="/penetrant-testing-new-orleans" element={<LazyRoute Component={PTNewOrleans} />} />
                  <Route path="/penetrant-testing-mumbai" element={<LazyRoute Component={PTMumbai} />} />
                  <Route path="/eddy-current-testing-singapore" element={<LazyRoute Component={ETSingapore} />} />
                  <Route path="/eddy-current-testing-chennai" element={<LazyRoute Component={ETChennai} />} />
                  <Route path="/eddy-current-testing-houston" element={<LazyRoute Component={ETHouston} />} />
                  <Route path="/eddy-current-testing-dubai" element={<LazyRoute Component={ETDubai} />} />
                  <Route path="/eddy-current-testing-mumbai" element={<LazyRoute Component={ETMumbai} />} />
                  <Route path="/eddy-current-testing-bangalore" element={<LazyRoute Component={ETBangalore} />} />
                  <Route path="/visual-testing-uk" element={<LazyRoute Component={VTUK} />} />
                  <Route path="/visual-testing-houston" element={<LazyRoute Component={VTHouston} />} />
                  <Route path="/visual-testing-dubai" element={<LazyRoute Component={VTDubai} />} />
                  <Route path="/visual-testing-saudi-arabia" element={<LazyRoute Component={VTSaudiArabia} />} />
                  <Route path="/visual-testing-singapore" element={<LazyRoute Component={VTSingapore} />} />
                  {/* Training Location Pages */}
                  <Route path="/ndt-training-usa" element={<LazyRoute Component={NDTTrainingUSA} />} />
                  <Route path="/ndt-training-dubai" element={<LazyRoute Component={NDTTrainingDubai} />} />
                  <Route path="/ndt-training-singapore" element={<LazyRoute Component={NDTTrainingSingapore} />} />
                  <Route path="/ndt-training-jakarta" element={<LazyRoute Component={NDTTrainingJakarta} />} />
                  <Route path="/erp-modules" element={<LazyRoute Component={ErpModulesHub} />} />
                  <Route path="/erp-industries" element={<LazyRoute Component={ErpIndustriesHub} />} />
                  <Route path="/free-trial" element={<LazyRoute Component={FreeTrial} />} />
                  <Route path="/ar/ndt-erp-saudi-arabia" element={<LazyRoute Component={ArNdtErpSaudiArabia} />} />
                  <Route path="/ar/ndt-erp-dubai" element={<LazyRoute Component={ArNdtErpDubai} />} />
                  <Route path="/ar/ndt-erp-riyadh" element={<LazyRoute Component={ArNdtErpRiyadh} />} />
                  <Route path="/ar/ndt-erp-abu-dhabi" element={<LazyRoute Component={ArNdtErpAbuDhabi} />} />
                  <Route path="/ar/ndt-erp-solution" element={<LazyRoute Component={ArNdtErpSolution} />} />
                  <Route path="/es/ndt-erp-mexico-city" element={<LazyRoute Component={EsNdtErpMexicoCity} />} />
                  <Route path="/es/ndt-erp-sao-paulo" element={<LazyRoute Component={EsNdtErpSaoPaulo} />} />
                  <Route path="/es/ndt-erp-buenos-aires" element={<LazyRoute Component={EsNdtErpBuenosAires} />} />
                  <Route path="/es/ndt-erp-bogota" element={<LazyRoute Component={EsNdtErpBogota} />} />
                  <Route path="/es/ndt-erp-solution" element={<LazyRoute Component={EsNdtErpSolution} />} />
                  <Route path="/case-studies" element={<LazyRoute Component={CaseStudiesHub} />} />
                  <Route path="/case-studies/remote-ndt-documentation-audit-qatar" element={<LazyRoute Component={CaseStoryPage} componentProps={{ slug: "remote-ndt-documentation-audit-qatar" }} />} />
                  <Route path="/case-studies/ut-weld-inspection-procedure-code-update-lng" element={<LazyRoute Component={CaseStoryPage} componentProps={{ slug: "ut-weld-inspection-procedure-code-update-lng" }} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-riyadh" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_riyadh} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-jubail" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_jubail} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-yanbu" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_yanbu} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-kuwait" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_kuwait} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-muscat" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_muscat} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-sharjah" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_sharjah} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-port-harcourt" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_port_harcourt} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-edmonton" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_edmonton} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-toronto" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_toronto} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-vancouver" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_vancouver} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-sao-paulo" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_sao_paulo} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_rio_de_janeiro} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-mexico-city" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_mexico_city} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-bangkok" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_bangkok} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_ho_chi_minh} />} />
                  <Route path="/erp-industries/calibration-laboratories-riyadh" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_riyadh} />} />
                  <Route path="/erp-industries/calibration-laboratories-jubail" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_jubail} />} />
                  <Route path="/erp-industries/calibration-laboratories-yanbu" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_yanbu} />} />
                  <Route path="/erp-industries/calibration-laboratories-kuwait" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_kuwait} />} />
                  <Route path="/erp-industries/calibration-laboratories-muscat" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_muscat} />} />
                  <Route path="/erp-industries/calibration-laboratories-sharjah" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_sharjah} />} />
                  <Route path="/erp-industries/calibration-laboratories-port-harcourt" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_port_harcourt} />} />
                  <Route path="/erp-industries/calibration-laboratories-edmonton" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_edmonton} />} />
                  <Route path="/erp-industries/calibration-laboratories-toronto" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_toronto} />} />
                  <Route path="/erp-industries/calibration-laboratories-vancouver" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_vancouver} />} />
                  <Route path="/erp-industries/calibration-laboratories-sao-paulo" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_sao_paulo} />} />
                  <Route path="/erp-industries/calibration-laboratories-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_rio_de_janeiro} />} />
                  <Route path="/erp-industries/calibration-laboratories-mexico-city" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_mexico_city} />} />
                  <Route path="/erp-industries/calibration-laboratories-bangkok" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_bangkok} />} />
                  <Route path="/erp-industries/calibration-laboratories-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_ho_chi_minh} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-riyadh" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_riyadh} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-jubail" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_jubail} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-yanbu" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_yanbu} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-kuwait" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_kuwait} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-muscat" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_muscat} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-sharjah" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_sharjah} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-port-harcourt" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_port_harcourt} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-edmonton" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_edmonton} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-toronto" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_toronto} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-vancouver" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_vancouver} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-sao-paulo" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_sao_paulo} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_rio_de_janeiro} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-mexico-city" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_mexico_city} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-bangkok" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_bangkok} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_ho_chi_minh} />} />
                  <Route path="/erp-industries/marine-survey-companies-riyadh" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_riyadh} />} />
                  <Route path="/erp-industries/marine-survey-companies-jubail" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_jubail} />} />
                  <Route path="/erp-industries/marine-survey-companies-yanbu" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_yanbu} />} />
                  <Route path="/erp-industries/marine-survey-companies-kuwait" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_kuwait} />} />
                  <Route path="/erp-industries/marine-survey-companies-muscat" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_muscat} />} />
                  <Route path="/erp-industries/marine-survey-companies-sharjah" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_sharjah} />} />
                  <Route path="/erp-industries/marine-survey-companies-port-harcourt" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_port_harcourt} />} />
                  <Route path="/erp-industries/marine-survey-companies-edmonton" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_edmonton} />} />
                  <Route path="/erp-industries/marine-survey-companies-toronto" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_toronto} />} />
                  <Route path="/erp-industries/marine-survey-companies-vancouver" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_vancouver} />} />
                  <Route path="/erp-industries/marine-survey-companies-sao-paulo" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_sao_paulo} />} />
                  <Route path="/erp-industries/marine-survey-companies-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_rio_de_janeiro} />} />
                  <Route path="/erp-industries/marine-survey-companies-mexico-city" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_mexico_city} />} />
                  <Route path="/erp-industries/marine-survey-companies-bangkok" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_bangkok} />} />
                  <Route path="/erp-industries/marine-survey-companies-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_ho_chi_minh} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-riyadh" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_riyadh} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-jubail" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_jubail} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-yanbu" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_yanbu} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-kuwait" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_kuwait} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-muscat" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_muscat} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-sharjah" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_sharjah} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-port-harcourt" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_port_harcourt} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-edmonton" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_edmonton} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-toronto" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_toronto} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-vancouver" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_vancouver} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-sao-paulo" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_sao_paulo} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_rio_de_janeiro} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-mexico-city" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_mexico_city} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-bangkok" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_bangkok} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_ho_chi_minh} />} />
                  <Route path="/erp-industries/aerospace-quality-control-riyadh" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_riyadh} />} />
                  <Route path="/erp-industries/aerospace-quality-control-jubail" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_jubail} />} />
                  <Route path="/erp-industries/aerospace-quality-control-yanbu" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_yanbu} />} />
                  <Route path="/erp-industries/aerospace-quality-control-kuwait" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_kuwait} />} />
                  <Route path="/erp-industries/aerospace-quality-control-muscat" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_muscat} />} />
                  <Route path="/erp-industries/aerospace-quality-control-sharjah" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_sharjah} />} />
                  <Route path="/erp-industries/aerospace-quality-control-port-harcourt" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_port_harcourt} />} />
                  <Route path="/erp-industries/aerospace-quality-control-edmonton" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_edmonton} />} />
                  <Route path="/erp-industries/aerospace-quality-control-toronto" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_toronto} />} />
                  <Route path="/erp-industries/aerospace-quality-control-vancouver" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_vancouver} />} />
                  <Route path="/erp-industries/aerospace-quality-control-sao-paulo" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_sao_paulo} />} />
                  <Route path="/erp-industries/aerospace-quality-control-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_rio_de_janeiro} />} />
                  <Route path="/erp-industries/aerospace-quality-control-mexico-city" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_mexico_city} />} />
                  <Route path="/erp-industries/aerospace-quality-control-bangkok" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_bangkok} />} />
                  <Route path="/erp-industries/aerospace-quality-control-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_ho_chi_minh} />} />
                  <Route path="/erp-industries/metrology-laboratories-riyadh" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_riyadh} />} />
                  <Route path="/erp-industries/metrology-laboratories-jubail" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_jubail} />} />
                  <Route path="/erp-industries/metrology-laboratories-yanbu" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_yanbu} />} />
                  <Route path="/erp-industries/metrology-laboratories-kuwait" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_kuwait} />} />
                  <Route path="/erp-industries/metrology-laboratories-muscat" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_muscat} />} />
                  <Route path="/erp-industries/metrology-laboratories-sharjah" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_sharjah} />} />
                  <Route path="/erp-industries/metrology-laboratories-port-harcourt" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_port_harcourt} />} />
                  <Route path="/erp-industries/metrology-laboratories-edmonton" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_edmonton} />} />
                  <Route path="/erp-industries/metrology-laboratories-toronto" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_toronto} />} />
                  <Route path="/erp-industries/metrology-laboratories-vancouver" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_vancouver} />} />
                  <Route path="/erp-industries/metrology-laboratories-sao-paulo" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_sao_paulo} />} />
                  <Route path="/erp-industries/metrology-laboratories-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_rio_de_janeiro} />} />
                  <Route path="/erp-industries/metrology-laboratories-mexico-city" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_mexico_city} />} />
                  <Route path="/erp-industries/metrology-laboratories-bangkok" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_bangkok} />} />
                  <Route path="/erp-industries/metrology-laboratories-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_ho_chi_minh} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-riyadh" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_riyadh} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-jubail" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_jubail} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-yanbu" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_yanbu} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-kuwait" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_kuwait} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-muscat" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_muscat} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-sharjah" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_sharjah} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-port-harcourt" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_port_harcourt} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-edmonton" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_edmonton} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-toronto" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_toronto} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-vancouver" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_vancouver} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-sao-paulo" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_sao_paulo} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_rio_de_janeiro} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-mexico-city" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_mexico_city} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-bangkok" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_bangkok} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_ho_chi_minh} />} />
                  <Route path="/erp-industries/construction-quality-assurance-riyadh" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_riyadh} />} />
                  <Route path="/erp-industries/construction-quality-assurance-jubail" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_jubail} />} />
                  <Route path="/erp-industries/construction-quality-assurance-yanbu" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_yanbu} />} />
                  <Route path="/erp-industries/construction-quality-assurance-kuwait" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_kuwait} />} />
                  <Route path="/erp-industries/construction-quality-assurance-muscat" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_muscat} />} />
                  <Route path="/erp-industries/construction-quality-assurance-sharjah" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_sharjah} />} />
                  <Route path="/erp-industries/construction-quality-assurance-port-harcourt" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_port_harcourt} />} />
                  <Route path="/erp-industries/construction-quality-assurance-edmonton" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_edmonton} />} />
                  <Route path="/erp-industries/construction-quality-assurance-toronto" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_toronto} />} />
                  <Route path="/erp-industries/construction-quality-assurance-vancouver" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_vancouver} />} />
                  <Route path="/erp-industries/construction-quality-assurance-sao-paulo" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_sao_paulo} />} />
                  <Route path="/erp-industries/construction-quality-assurance-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_rio_de_janeiro} />} />
                  <Route path="/erp-industries/construction-quality-assurance-mexico-city" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_mexico_city} />} />
                  <Route path="/erp-industries/construction-quality-assurance-bangkok" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_bangkok} />} />
                  <Route path="/erp-industries/construction-quality-assurance-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_ho_chi_minh} />} />
                  <Route path="/erp-industries/geotechnical-engineering-riyadh" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_riyadh} />} />
                  <Route path="/erp-industries/geotechnical-engineering-jubail" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_jubail} />} />
                  <Route path="/erp-industries/geotechnical-engineering-yanbu" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_yanbu} />} />
                  <Route path="/erp-industries/geotechnical-engineering-kuwait" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_kuwait} />} />
                  <Route path="/erp-industries/geotechnical-engineering-muscat" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_muscat} />} />
                  <Route path="/erp-industries/geotechnical-engineering-sharjah" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_sharjah} />} />
                  <Route path="/erp-industries/geotechnical-engineering-port-harcourt" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_port_harcourt} />} />
                  <Route path="/erp-industries/geotechnical-engineering-edmonton" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_edmonton} />} />
                  <Route path="/erp-industries/geotechnical-engineering-toronto" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_toronto} />} />
                  <Route path="/erp-industries/geotechnical-engineering-vancouver" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_vancouver} />} />
                  <Route path="/erp-industries/geotechnical-engineering-sao-paulo" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_sao_paulo} />} />
                  <Route path="/erp-industries/geotechnical-engineering-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_rio_de_janeiro} />} />
                  <Route path="/erp-industries/geotechnical-engineering-mexico-city" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_mexico_city} />} />
                  <Route path="/erp-industries/geotechnical-engineering-bangkok" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_bangkok} />} />
                  <Route path="/erp-industries/geotechnical-engineering-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_ho_chi_minh} />} />
                  <Route path="/erp-industries/environmental-testing-labs-riyadh" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_riyadh} />} />
                  <Route path="/erp-industries/environmental-testing-labs-jubail" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_jubail} />} />
                  <Route path="/erp-industries/environmental-testing-labs-yanbu" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_yanbu} />} />
                  <Route path="/erp-industries/environmental-testing-labs-kuwait" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_kuwait} />} />
                  <Route path="/erp-industries/environmental-testing-labs-muscat" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_muscat} />} />
                  <Route path="/erp-industries/environmental-testing-labs-sharjah" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_sharjah} />} />
                  <Route path="/erp-industries/environmental-testing-labs-port-harcourt" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_port_harcourt} />} />
                  <Route path="/erp-industries/environmental-testing-labs-edmonton" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_edmonton} />} />
                  <Route path="/erp-industries/environmental-testing-labs-toronto" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_toronto} />} />
                  <Route path="/erp-industries/environmental-testing-labs-vancouver" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_vancouver} />} />
                  <Route path="/erp-industries/environmental-testing-labs-sao-paulo" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_sao_paulo} />} />
                  <Route path="/erp-industries/environmental-testing-labs-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_rio_de_janeiro} />} />
                  <Route path="/erp-industries/environmental-testing-labs-mexico-city" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_mexico_city} />} />
                  <Route path="/erp-industries/environmental-testing-labs-bangkok" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_bangkok} />} />
                  <Route path="/erp-industries/environmental-testing-labs-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_ho_chi_minh} />} />
                  <Route path="/erp-industries/oilfield-services-riyadh" element={<LazyRoute Component={ErpIndCity_oilfield_services_riyadh} />} />
                  <Route path="/erp-industries/oilfield-services-jubail" element={<LazyRoute Component={ErpIndCity_oilfield_services_jubail} />} />
                  <Route path="/erp-industries/oilfield-services-yanbu" element={<LazyRoute Component={ErpIndCity_oilfield_services_yanbu} />} />
                  <Route path="/erp-industries/oilfield-services-kuwait" element={<LazyRoute Component={ErpIndCity_oilfield_services_kuwait} />} />
                  <Route path="/erp-industries/oilfield-services-muscat" element={<LazyRoute Component={ErpIndCity_oilfield_services_muscat} />} />
                  <Route path="/erp-industries/oilfield-services-sharjah" element={<LazyRoute Component={ErpIndCity_oilfield_services_sharjah} />} />
                  <Route path="/erp-industries/oilfield-services-port-harcourt" element={<LazyRoute Component={ErpIndCity_oilfield_services_port_harcourt} />} />
                  <Route path="/erp-industries/oilfield-services-edmonton" element={<LazyRoute Component={ErpIndCity_oilfield_services_edmonton} />} />
                  <Route path="/erp-industries/oilfield-services-toronto" element={<LazyRoute Component={ErpIndCity_oilfield_services_toronto} />} />
                  <Route path="/erp-industries/oilfield-services-vancouver" element={<LazyRoute Component={ErpIndCity_oilfield_services_vancouver} />} />
                  <Route path="/erp-industries/oilfield-services-sao-paulo" element={<LazyRoute Component={ErpIndCity_oilfield_services_sao_paulo} />} />
                  <Route path="/erp-industries/oilfield-services-rio-de-janeiro" element={<LazyRoute Component={ErpIndCity_oilfield_services_rio_de_janeiro} />} />
                  <Route path="/erp-industries/oilfield-services-mexico-city" element={<LazyRoute Component={ErpIndCity_oilfield_services_mexico_city} />} />
                  <Route path="/erp-industries/oilfield-services-bangkok" element={<LazyRoute Component={ErpIndCity_oilfield_services_bangkok} />} />
                  <Route path="/erp-industries/oilfield-services-ho-chi-minh" element={<LazyRoute Component={ErpIndCity_oilfield_services_ho_chi_minh} />} />
                  <Route path="/erp-modules/certification-tracking-riyadh" element={<LazyRoute Component={ErpMC_certification_tracking_riyadh} />} />
                  <Route path="/erp-modules/certification-tracking-jubail" element={<LazyRoute Component={ErpMC_certification_tracking_jubail} />} />
                  <Route path="/erp-modules/certification-tracking-yanbu" element={<LazyRoute Component={ErpMC_certification_tracking_yanbu} />} />
                  <Route path="/erp-modules/certification-tracking-kuwait" element={<LazyRoute Component={ErpMC_certification_tracking_kuwait} />} />
                  <Route path="/erp-modules/certification-tracking-muscat" element={<LazyRoute Component={ErpMC_certification_tracking_muscat} />} />
                  <Route path="/erp-modules/certification-tracking-sharjah" element={<LazyRoute Component={ErpMC_certification_tracking_sharjah} />} />
                  <Route path="/erp-modules/certification-tracking-port-harcourt" element={<LazyRoute Component={ErpMC_certification_tracking_port_harcourt} />} />
                  <Route path="/erp-modules/certification-tracking-edmonton" element={<LazyRoute Component={ErpMC_certification_tracking_edmonton} />} />
                  <Route path="/erp-modules/certification-tracking-toronto" element={<LazyRoute Component={ErpMC_certification_tracking_toronto} />} />
                  <Route path="/erp-modules/certification-tracking-vancouver" element={<LazyRoute Component={ErpMC_certification_tracking_vancouver} />} />
                  <Route path="/erp-modules/certification-tracking-sao-paulo" element={<LazyRoute Component={ErpMC_certification_tracking_sao_paulo} />} />
                  <Route path="/erp-modules/certification-tracking-rio-de-janeiro" element={<LazyRoute Component={ErpMC_certification_tracking_rio_de_janeiro} />} />
                  <Route path="/erp-modules/certification-tracking-mexico-city" element={<LazyRoute Component={ErpMC_certification_tracking_mexico_city} />} />
                  <Route path="/erp-modules/certification-tracking-bangkok" element={<LazyRoute Component={ErpMC_certification_tracking_bangkok} />} />
                  <Route path="/erp-modules/certification-tracking-ho-chi-minh" element={<LazyRoute Component={ErpMC_certification_tracking_ho_chi_minh} />} />
                  <Route path="/erp-modules/work-order-management-riyadh" element={<LazyRoute Component={ErpMC_work_order_management_riyadh} />} />
                  <Route path="/erp-modules/work-order-management-jubail" element={<LazyRoute Component={ErpMC_work_order_management_jubail} />} />
                  <Route path="/erp-modules/work-order-management-yanbu" element={<LazyRoute Component={ErpMC_work_order_management_yanbu} />} />
                  <Route path="/erp-modules/work-order-management-kuwait" element={<LazyRoute Component={ErpMC_work_order_management_kuwait} />} />
                  <Route path="/erp-modules/work-order-management-muscat" element={<LazyRoute Component={ErpMC_work_order_management_muscat} />} />
                  <Route path="/erp-modules/work-order-management-sharjah" element={<LazyRoute Component={ErpMC_work_order_management_sharjah} />} />
                  <Route path="/erp-modules/work-order-management-port-harcourt" element={<LazyRoute Component={ErpMC_work_order_management_port_harcourt} />} />
                  <Route path="/erp-modules/work-order-management-edmonton" element={<LazyRoute Component={ErpMC_work_order_management_edmonton} />} />
                  <Route path="/erp-modules/work-order-management-toronto" element={<LazyRoute Component={ErpMC_work_order_management_toronto} />} />
                  <Route path="/erp-modules/work-order-management-vancouver" element={<LazyRoute Component={ErpMC_work_order_management_vancouver} />} />
                  <Route path="/erp-modules/work-order-management-sao-paulo" element={<LazyRoute Component={ErpMC_work_order_management_sao_paulo} />} />
                  <Route path="/erp-modules/work-order-management-rio-de-janeiro" element={<LazyRoute Component={ErpMC_work_order_management_rio_de_janeiro} />} />
                  <Route path="/erp-modules/work-order-management-mexico-city" element={<LazyRoute Component={ErpMC_work_order_management_mexico_city} />} />
                  <Route path="/erp-modules/work-order-management-bangkok" element={<LazyRoute Component={ErpMC_work_order_management_bangkok} />} />
                  <Route path="/erp-modules/work-order-management-ho-chi-minh" element={<LazyRoute Component={ErpMC_work_order_management_ho_chi_minh} />} />
                  <Route path="/erp-modules/inspection-scheduling-riyadh" element={<LazyRoute Component={ErpMC_inspection_scheduling_riyadh} />} />
                  <Route path="/erp-modules/inspection-scheduling-jubail" element={<LazyRoute Component={ErpMC_inspection_scheduling_jubail} />} />
                  <Route path="/erp-modules/inspection-scheduling-yanbu" element={<LazyRoute Component={ErpMC_inspection_scheduling_yanbu} />} />
                  <Route path="/erp-modules/inspection-scheduling-kuwait" element={<LazyRoute Component={ErpMC_inspection_scheduling_kuwait} />} />
                  <Route path="/erp-modules/inspection-scheduling-muscat" element={<LazyRoute Component={ErpMC_inspection_scheduling_muscat} />} />
                  <Route path="/erp-modules/inspection-scheduling-sharjah" element={<LazyRoute Component={ErpMC_inspection_scheduling_sharjah} />} />
                  <Route path="/erp-modules/inspection-scheduling-port-harcourt" element={<LazyRoute Component={ErpMC_inspection_scheduling_port_harcourt} />} />
                  <Route path="/erp-modules/inspection-scheduling-edmonton" element={<LazyRoute Component={ErpMC_inspection_scheduling_edmonton} />} />
                  <Route path="/erp-modules/inspection-scheduling-toronto" element={<LazyRoute Component={ErpMC_inspection_scheduling_toronto} />} />
                  <Route path="/erp-modules/inspection-scheduling-vancouver" element={<LazyRoute Component={ErpMC_inspection_scheduling_vancouver} />} />
                  <Route path="/erp-modules/inspection-scheduling-sao-paulo" element={<LazyRoute Component={ErpMC_inspection_scheduling_sao_paulo} />} />
                  <Route path="/erp-modules/inspection-scheduling-rio-de-janeiro" element={<LazyRoute Component={ErpMC_inspection_scheduling_rio_de_janeiro} />} />
                  <Route path="/erp-modules/inspection-scheduling-mexico-city" element={<LazyRoute Component={ErpMC_inspection_scheduling_mexico_city} />} />
                  <Route path="/erp-modules/inspection-scheduling-bangkok" element={<LazyRoute Component={ErpMC_inspection_scheduling_bangkok} />} />
                  <Route path="/erp-modules/inspection-scheduling-ho-chi-minh" element={<LazyRoute Component={ErpMC_inspection_scheduling_ho_chi_minh} />} />
                  <Route path="/erp-modules/calibration-management-riyadh" element={<LazyRoute Component={ErpMC_calibration_management_riyadh} />} />
                  <Route path="/erp-modules/calibration-management-jubail" element={<LazyRoute Component={ErpMC_calibration_management_jubail} />} />
                  <Route path="/erp-modules/calibration-management-yanbu" element={<LazyRoute Component={ErpMC_calibration_management_yanbu} />} />
                  <Route path="/erp-modules/calibration-management-kuwait" element={<LazyRoute Component={ErpMC_calibration_management_kuwait} />} />
                  <Route path="/erp-modules/calibration-management-muscat" element={<LazyRoute Component={ErpMC_calibration_management_muscat} />} />
                  <Route path="/erp-modules/calibration-management-sharjah" element={<LazyRoute Component={ErpMC_calibration_management_sharjah} />} />
                  <Route path="/erp-modules/calibration-management-port-harcourt" element={<LazyRoute Component={ErpMC_calibration_management_port_harcourt} />} />
                  <Route path="/erp-modules/calibration-management-edmonton" element={<LazyRoute Component={ErpMC_calibration_management_edmonton} />} />
                  <Route path="/erp-modules/calibration-management-toronto" element={<LazyRoute Component={ErpMC_calibration_management_toronto} />} />
                  <Route path="/erp-modules/calibration-management-vancouver" element={<LazyRoute Component={ErpMC_calibration_management_vancouver} />} />
                  <Route path="/erp-modules/calibration-management-sao-paulo" element={<LazyRoute Component={ErpMC_calibration_management_sao_paulo} />} />
                  <Route path="/erp-modules/calibration-management-rio-de-janeiro" element={<LazyRoute Component={ErpMC_calibration_management_rio_de_janeiro} />} />
                  <Route path="/erp-modules/calibration-management-mexico-city" element={<LazyRoute Component={ErpMC_calibration_management_mexico_city} />} />
                  <Route path="/erp-modules/calibration-management-bangkok" element={<LazyRoute Component={ErpMC_calibration_management_bangkok} />} />
                  <Route path="/erp-modules/calibration-management-ho-chi-minh" element={<LazyRoute Component={ErpMC_calibration_management_ho_chi_minh} />} />
                  <Route path="/erp-modules/corrosion-tracking-riyadh" element={<LazyRoute Component={ErpMC_corrosion_tracking_riyadh} />} />
                  <Route path="/erp-modules/corrosion-tracking-jubail" element={<LazyRoute Component={ErpMC_corrosion_tracking_jubail} />} />
                  <Route path="/erp-modules/corrosion-tracking-yanbu" element={<LazyRoute Component={ErpMC_corrosion_tracking_yanbu} />} />
                  <Route path="/erp-modules/corrosion-tracking-kuwait" element={<LazyRoute Component={ErpMC_corrosion_tracking_kuwait} />} />
                  <Route path="/erp-modules/corrosion-tracking-muscat" element={<LazyRoute Component={ErpMC_corrosion_tracking_muscat} />} />
                  <Route path="/erp-modules/corrosion-tracking-sharjah" element={<LazyRoute Component={ErpMC_corrosion_tracking_sharjah} />} />
                  <Route path="/erp-modules/corrosion-tracking-port-harcourt" element={<LazyRoute Component={ErpMC_corrosion_tracking_port_harcourt} />} />
                  <Route path="/erp-modules/corrosion-tracking-edmonton" element={<LazyRoute Component={ErpMC_corrosion_tracking_edmonton} />} />
                  <Route path="/erp-modules/corrosion-tracking-toronto" element={<LazyRoute Component={ErpMC_corrosion_tracking_toronto} />} />
                  <Route path="/erp-modules/corrosion-tracking-vancouver" element={<LazyRoute Component={ErpMC_corrosion_tracking_vancouver} />} />
                  <Route path="/erp-modules/corrosion-tracking-sao-paulo" element={<LazyRoute Component={ErpMC_corrosion_tracking_sao_paulo} />} />
                  <Route path="/erp-modules/corrosion-tracking-rio-de-janeiro" element={<LazyRoute Component={ErpMC_corrosion_tracking_rio_de_janeiro} />} />
                  <Route path="/erp-modules/corrosion-tracking-mexico-city" element={<LazyRoute Component={ErpMC_corrosion_tracking_mexico_city} />} />
                  <Route path="/erp-modules/corrosion-tracking-bangkok" element={<LazyRoute Component={ErpMC_corrosion_tracking_bangkok} />} />
                  <Route path="/erp-modules/corrosion-tracking-ho-chi-minh" element={<LazyRoute Component={ErpMC_corrosion_tracking_ho_chi_minh} />} />
                  <Route path="/erp/calibration-management-calibration-laboratories-singapore" element={<LazyRoute Component={ErpTriple_calibration_management_calibration_laboratories_singapore} />} />
                  <Route path="/erp/calibration-management-calibration-laboratories-dubai" element={<LazyRoute Component={ErpTriple_calibration_management_calibration_laboratories_dubai} />} />
                  <Route path="/erp/calibration-management-calibration-laboratories-mumbai" element={<LazyRoute Component={ErpTriple_calibration_management_calibration_laboratories_mumbai} />} />
                  <Route path="/erp/calibration-management-calibration-laboratories-london" element={<LazyRoute Component={ErpTriple_calibration_management_calibration_laboratories_london} />} />
                  <Route path="/erp/calibration-management-calibration-laboratories-houston" element={<LazyRoute Component={ErpTriple_calibration_management_calibration_laboratories_houston} />} />
                  <Route path="/erp/certification-tracking-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_certification_tracking_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/certification-tracking-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_certification_tracking_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/certification-tracking-ndt-inspection-companies-saudi-arabia" element={<LazyRoute Component={ErpTriple_certification_tracking_ndt_inspection_companies_saudi_arabia} />} />
                  <Route path="/erp/certification-tracking-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_certification_tracking_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/certification-tracking-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_certification_tracking_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/certification-tracking-ndt-inspection-companies-hyderabad" element={<LazyRoute Component={ErpTriple_certification_tracking_ndt_inspection_companies_hyderabad} />} />
                  <Route path="/erp/asset-management-pipeline-integrity-services-houston" element={<LazyRoute Component={ErpTriple_asset_management_pipeline_integrity_services_houston} />} />
                  <Route path="/erp/asset-management-pipeline-integrity-services-calgary" element={<LazyRoute Component={ErpTriple_asset_management_pipeline_integrity_services_calgary} />} />
                  <Route path="/erp/asset-management-pipeline-integrity-services-edmonton" element={<LazyRoute Component={ErpTriple_asset_management_pipeline_integrity_services_edmonton} />} />
                  <Route path="/erp/asset-management-pipeline-integrity-services-saudi-arabia" element={<LazyRoute Component={ErpTriple_asset_management_pipeline_integrity_services_saudi_arabia} />} />
                  <Route path="/erp/asset-management-pipeline-integrity-services-lagos" element={<LazyRoute Component={ErpTriple_asset_management_pipeline_integrity_services_lagos} />} />
                  <Route path="/erp/audit-management-aerospace-quality-control-houston" element={<LazyRoute Component={ErpTriple_audit_management_aerospace_quality_control_houston} />} />
                  <Route path="/erp/audit-management-aerospace-quality-control-london" element={<LazyRoute Component={ErpTriple_audit_management_aerospace_quality_control_london} />} />
                  <Route path="/erp/audit-management-aerospace-quality-control-hyderabad" element={<LazyRoute Component={ErpTriple_audit_management_aerospace_quality_control_hyderabad} />} />
                  <Route path="/erp/audit-management-aerospace-quality-control-perth" element={<LazyRoute Component={ErpTriple_audit_management_aerospace_quality_control_perth} />} />
                  <Route path="/erp/audit-management-aerospace-quality-control-singapore" element={<LazyRoute Component={ErpTriple_audit_management_aerospace_quality_control_singapore} />} />
                  <Route path="/erp/work-order-management-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_work_order_management_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/work-order-management-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_work_order_management_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/work-order-management-ndt-inspection-companies-saudi-arabia" element={<LazyRoute Component={ErpTriple_work_order_management_ndt_inspection_companies_saudi_arabia} />} />
                  <Route path="/erp/work-order-management-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_work_order_management_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/work-order-management-ndt-inspection-companies-jubail" element={<LazyRoute Component={ErpTriple_work_order_management_ndt_inspection_companies_jubail} />} />
                  <Route path="/erp/work-order-management-ndt-inspection-companies-yanbu" element={<LazyRoute Component={ErpTriple_work_order_management_ndt_inspection_companies_yanbu} />} />
                  <Route path="/erp/inspection-scheduling-pipeline-integrity-services-houston" element={<LazyRoute Component={ErpTriple_inspection_scheduling_pipeline_integrity_services_houston} />} />
                  <Route path="/erp/inspection-scheduling-pipeline-integrity-services-calgary" element={<LazyRoute Component={ErpTriple_inspection_scheduling_pipeline_integrity_services_calgary} />} />
                  <Route path="/erp/inspection-scheduling-pipeline-integrity-services-edmonton" element={<LazyRoute Component={ErpTriple_inspection_scheduling_pipeline_integrity_services_edmonton} />} />
                  <Route path="/erp/inspection-scheduling-pipeline-integrity-services-lagos" element={<LazyRoute Component={ErpTriple_inspection_scheduling_pipeline_integrity_services_lagos} />} />
                  <Route path="/erp/inspection-scheduling-pipeline-integrity-services-port-harcourt" element={<LazyRoute Component={ErpTriple_inspection_scheduling_pipeline_integrity_services_port_harcourt} />} />
                  <Route path="/erp/corrosion-tracking-oilfield-services-houston" element={<LazyRoute Component={ErpTriple_corrosion_tracking_oilfield_services_houston} />} />
                  <Route path="/erp/corrosion-tracking-oilfield-services-calgary" element={<LazyRoute Component={ErpTriple_corrosion_tracking_oilfield_services_calgary} />} />
                  <Route path="/erp/corrosion-tracking-oilfield-services-saudi-arabia" element={<LazyRoute Component={ErpTriple_corrosion_tracking_oilfield_services_saudi_arabia} />} />
                  <Route path="/erp/corrosion-tracking-oilfield-services-kuwait" element={<LazyRoute Component={ErpTriple_corrosion_tracking_oilfield_services_kuwait} />} />
                  <Route path="/erp/corrosion-tracking-oilfield-services-jubail" element={<LazyRoute Component={ErpTriple_corrosion_tracking_oilfield_services_jubail} />} />
                  <Route path="/erp/quality-management-welding-fabrication-shops-houston" element={<LazyRoute Component={ErpTriple_quality_management_welding_fabrication_shops_houston} />} />
                  <Route path="/erp/quality-management-welding-fabrication-shops-mumbai" element={<LazyRoute Component={ErpTriple_quality_management_welding_fabrication_shops_mumbai} />} />
                  <Route path="/erp/quality-management-welding-fabrication-shops-singapore" element={<LazyRoute Component={ErpTriple_quality_management_welding_fabrication_shops_singapore} />} />
                  <Route path="/erp/quality-management-welding-fabrication-shops-calgary" element={<LazyRoute Component={ErpTriple_quality_management_welding_fabrication_shops_calgary} />} />
                  <Route path="/erp/quality-management-welding-fabrication-shops-jubail" element={<LazyRoute Component={ErpTriple_quality_management_welding_fabrication_shops_jubail} />} />
                  <Route path="/erp/project-management-pipeline-integrity-services-houston" element={<LazyRoute Component={ErpTriple_project_management_pipeline_integrity_services_houston} />} />
                  <Route path="/erp/project-management-pipeline-integrity-services-calgary" element={<LazyRoute Component={ErpTriple_project_management_pipeline_integrity_services_calgary} />} />
                  <Route path="/erp/project-management-pipeline-integrity-services-lagos" element={<LazyRoute Component={ErpTriple_project_management_pipeline_integrity_services_lagos} />} />
                  <Route path="/erp/project-management-pipeline-integrity-services-port-harcourt" element={<LazyRoute Component={ErpTriple_project_management_pipeline_integrity_services_port_harcourt} />} />
                  <Route path="/erp/project-management-pipeline-integrity-services-edmonton" element={<LazyRoute Component={ErpTriple_project_management_pipeline_integrity_services_edmonton} />} />
                  <Route path="/erp/document-control-calibration-laboratories-singapore" element={<LazyRoute Component={ErpTriple_document_control_calibration_laboratories_singapore} />} />
                  <Route path="/erp/document-control-calibration-laboratories-mumbai" element={<LazyRoute Component={ErpTriple_document_control_calibration_laboratories_mumbai} />} />
                  <Route path="/erp/document-control-calibration-laboratories-london" element={<LazyRoute Component={ErpTriple_document_control_calibration_laboratories_london} />} />
                  <Route path="/erp/document-control-calibration-laboratories-dubai" element={<LazyRoute Component={ErpTriple_document_control_calibration_laboratories_dubai} />} />
                  <Route path="/erp/document-control-calibration-laboratories-houston" element={<LazyRoute Component={ErpTriple_document_control_calibration_laboratories_houston} />} />
                  <Route path="/press/saep-1142-acs-01-pts-templates" element={<LazyRoute Component={PressSaep1142Acs01PtsTemplates} />} />
                  <Route path="/press/iso-17025-calibration-laboratory-erp" element={<LazyRoute Component={PressIso17025CalibrationLaboratoryErp} />} />
                  <Route path="/press/free-templates-2026-launch" element={<LazyRoute Component={PressFreeTemplates2026Launch} />} />
                  <Route path="/press" element={<LazyRoute Component={PressHub} />} />
                  <Route path="/press/atlantis-ndt-erp-launch-2026" element={<LazyRoute Component={PressLaunch2026} />} />
                  <Route path="/compare" element={<LazyRoute Component={ErpCompareHub} />} />
                  <Route path="/compare/vs-sap-pm" element={<LazyRoute Component={VsSapPm} />} />
                  <Route path="/compare/vs-meridium" element={<LazyRoute Component={VsMeridium} />} />
                  <Route path="/compare/vs-aspentech-mtell" element={<LazyRoute Component={VsAspentechMtell} />} />
                  <Route path="/compare/vs-ge-vernova-apm" element={<LazyRoute Component={VsGeVernovaApm} />} />
                  <Route path="/compare/vs-bentley-assetwise" element={<LazyRoute Component={VsBentleyAssetwise} />} />
                  <Route path="/compare/vs-netsuite" element={<LazyRoute Component={VsNetsuite} />} />
                  <Route path="/compare/vs-quickbooks" element={<LazyRoute Component={VsQuickbooks} />} />
                  <Route path="/compare/vs-procore" element={<LazyRoute Component={VsProcore} />} />
                  <Route path="/compare/vs-etq-reliance" element={<LazyRoute Component={VsEtqReliance} />} />
                  <Route path="/erp-modules/inventory-management-houston" element={<LazyRoute Component={ErpMC_inventory_management_houston} />} />
                  <Route path="/erp-modules/inventory-management-dubai" element={<LazyRoute Component={ErpMC_inventory_management_dubai} />} />
                  <Route path="/erp-modules/inventory-management-abu-dhabi" element={<LazyRoute Component={ErpMC_inventory_management_abu_dhabi} />} />
                  <Route path="/erp-modules/inventory-management-saudi-arabia" element={<LazyRoute Component={ErpMC_inventory_management_saudi_arabia} />} />
                  <Route path="/erp-modules/inventory-management-singapore" element={<LazyRoute Component={ErpMC_inventory_management_singapore} />} />
                  <Route path="/erp-modules/inventory-management-mumbai" element={<LazyRoute Component={ErpMC_inventory_management_mumbai} />} />
                  <Route path="/erp-modules/inventory-management-hyderabad" element={<LazyRoute Component={ErpMC_inventory_management_hyderabad} />} />
                  <Route path="/erp-modules/inventory-management-london" element={<LazyRoute Component={ErpMC_inventory_management_london} />} />
                  <Route path="/erp-modules/inventory-management-aberdeen" element={<LazyRoute Component={ErpMC_inventory_management_aberdeen} />} />
                  <Route path="/erp-modules/inventory-management-calgary" element={<LazyRoute Component={ErpMC_inventory_management_calgary} />} />
                  <Route path="/erp-modules/inventory-management-perth" element={<LazyRoute Component={ErpMC_inventory_management_perth} />} />
                  <Route path="/erp-modules/inventory-management-doha" element={<LazyRoute Component={ErpMC_inventory_management_doha} />} />
                  <Route path="/erp-modules/inventory-management-kuala-lumpur" element={<LazyRoute Component={ErpMC_inventory_management_kuala_lumpur} />} />
                  <Route path="/erp-modules/inventory-management-jakarta" element={<LazyRoute Component={ErpMC_inventory_management_jakarta} />} />
                  <Route path="/erp-modules/inventory-management-lagos" element={<LazyRoute Component={ErpMC_inventory_management_lagos} />} />
                  <Route path="/erp-modules/audit-management-houston" element={<LazyRoute Component={ErpMC_audit_management_houston} />} />
                  <Route path="/erp-modules/audit-management-dubai" element={<LazyRoute Component={ErpMC_audit_management_dubai} />} />
                  <Route path="/erp-modules/audit-management-abu-dhabi" element={<LazyRoute Component={ErpMC_audit_management_abu_dhabi} />} />
                  <Route path="/erp-modules/audit-management-saudi-arabia" element={<LazyRoute Component={ErpMC_audit_management_saudi_arabia} />} />
                  <Route path="/erp-modules/audit-management-singapore" element={<LazyRoute Component={ErpMC_audit_management_singapore} />} />
                  <Route path="/erp-modules/audit-management-mumbai" element={<LazyRoute Component={ErpMC_audit_management_mumbai} />} />
                  <Route path="/erp-modules/audit-management-hyderabad" element={<LazyRoute Component={ErpMC_audit_management_hyderabad} />} />
                  <Route path="/erp-modules/audit-management-london" element={<LazyRoute Component={ErpMC_audit_management_london} />} />
                  <Route path="/erp-modules/audit-management-aberdeen" element={<LazyRoute Component={ErpMC_audit_management_aberdeen} />} />
                  <Route path="/erp-modules/audit-management-calgary" element={<LazyRoute Component={ErpMC_audit_management_calgary} />} />
                  <Route path="/erp-modules/audit-management-perth" element={<LazyRoute Component={ErpMC_audit_management_perth} />} />
                  <Route path="/erp-modules/audit-management-doha" element={<LazyRoute Component={ErpMC_audit_management_doha} />} />
                  <Route path="/erp-modules/audit-management-kuala-lumpur" element={<LazyRoute Component={ErpMC_audit_management_kuala_lumpur} />} />
                  <Route path="/erp-modules/audit-management-jakarta" element={<LazyRoute Component={ErpMC_audit_management_jakarta} />} />
                  <Route path="/erp-modules/audit-management-lagos" element={<LazyRoute Component={ErpMC_audit_management_lagos} />} />
                  <Route path="/erp-modules/document-control-houston" element={<LazyRoute Component={ErpMC_document_control_houston} />} />
                  <Route path="/erp-modules/document-control-dubai" element={<LazyRoute Component={ErpMC_document_control_dubai} />} />
                  <Route path="/erp-modules/document-control-abu-dhabi" element={<LazyRoute Component={ErpMC_document_control_abu_dhabi} />} />
                  <Route path="/erp-modules/document-control-saudi-arabia" element={<LazyRoute Component={ErpMC_document_control_saudi_arabia} />} />
                  <Route path="/erp-modules/document-control-singapore" element={<LazyRoute Component={ErpMC_document_control_singapore} />} />
                  <Route path="/erp-modules/document-control-mumbai" element={<LazyRoute Component={ErpMC_document_control_mumbai} />} />
                  <Route path="/erp-modules/document-control-hyderabad" element={<LazyRoute Component={ErpMC_document_control_hyderabad} />} />
                  <Route path="/erp-modules/document-control-london" element={<LazyRoute Component={ErpMC_document_control_london} />} />
                  <Route path="/erp-modules/document-control-aberdeen" element={<LazyRoute Component={ErpMC_document_control_aberdeen} />} />
                  <Route path="/erp-modules/document-control-calgary" element={<LazyRoute Component={ErpMC_document_control_calgary} />} />
                  <Route path="/erp-modules/document-control-perth" element={<LazyRoute Component={ErpMC_document_control_perth} />} />
                  <Route path="/erp-modules/document-control-doha" element={<LazyRoute Component={ErpMC_document_control_doha} />} />
                  <Route path="/erp-modules/document-control-kuala-lumpur" element={<LazyRoute Component={ErpMC_document_control_kuala_lumpur} />} />
                  <Route path="/erp-modules/document-control-jakarta" element={<LazyRoute Component={ErpMC_document_control_jakarta} />} />
                  <Route path="/erp-modules/document-control-lagos" element={<LazyRoute Component={ErpMC_document_control_lagos} />} />
                  <Route path="/erp-modules/asset-management-houston" element={<LazyRoute Component={ErpMC_asset_management_houston} />} />
                  <Route path="/erp-modules/asset-management-dubai" element={<LazyRoute Component={ErpMC_asset_management_dubai} />} />
                  <Route path="/erp-modules/asset-management-abu-dhabi" element={<LazyRoute Component={ErpMC_asset_management_abu_dhabi} />} />
                  <Route path="/erp-modules/asset-management-saudi-arabia" element={<LazyRoute Component={ErpMC_asset_management_saudi_arabia} />} />
                  <Route path="/erp-modules/asset-management-singapore" element={<LazyRoute Component={ErpMC_asset_management_singapore} />} />
                  <Route path="/erp-modules/asset-management-mumbai" element={<LazyRoute Component={ErpMC_asset_management_mumbai} />} />
                  <Route path="/erp-modules/asset-management-hyderabad" element={<LazyRoute Component={ErpMC_asset_management_hyderabad} />} />
                  <Route path="/erp-modules/asset-management-london" element={<LazyRoute Component={ErpMC_asset_management_london} />} />
                  <Route path="/erp-modules/asset-management-aberdeen" element={<LazyRoute Component={ErpMC_asset_management_aberdeen} />} />
                  <Route path="/erp-modules/asset-management-calgary" element={<LazyRoute Component={ErpMC_asset_management_calgary} />} />
                  <Route path="/erp-modules/asset-management-perth" element={<LazyRoute Component={ErpMC_asset_management_perth} />} />
                  <Route path="/erp-modules/asset-management-doha" element={<LazyRoute Component={ErpMC_asset_management_doha} />} />
                  <Route path="/erp-modules/asset-management-kuala-lumpur" element={<LazyRoute Component={ErpMC_asset_management_kuala_lumpur} />} />
                  <Route path="/erp-modules/asset-management-jakarta" element={<LazyRoute Component={ErpMC_asset_management_jakarta} />} />
                  <Route path="/erp-modules/asset-management-lagos" element={<LazyRoute Component={ErpMC_asset_management_lagos} />} />
                  <Route path="/erp-modules/quality-management-houston" element={<LazyRoute Component={ErpMC_quality_management_houston} />} />
                  <Route path="/erp-modules/quality-management-dubai" element={<LazyRoute Component={ErpMC_quality_management_dubai} />} />
                  <Route path="/erp-modules/quality-management-abu-dhabi" element={<LazyRoute Component={ErpMC_quality_management_abu_dhabi} />} />
                  <Route path="/erp-modules/quality-management-saudi-arabia" element={<LazyRoute Component={ErpMC_quality_management_saudi_arabia} />} />
                  <Route path="/erp-modules/quality-management-singapore" element={<LazyRoute Component={ErpMC_quality_management_singapore} />} />
                  <Route path="/erp-modules/quality-management-mumbai" element={<LazyRoute Component={ErpMC_quality_management_mumbai} />} />
                  <Route path="/erp-modules/quality-management-hyderabad" element={<LazyRoute Component={ErpMC_quality_management_hyderabad} />} />
                  <Route path="/erp-modules/quality-management-london" element={<LazyRoute Component={ErpMC_quality_management_london} />} />
                  <Route path="/erp-modules/quality-management-aberdeen" element={<LazyRoute Component={ErpMC_quality_management_aberdeen} />} />
                  <Route path="/erp-modules/quality-management-calgary" element={<LazyRoute Component={ErpMC_quality_management_calgary} />} />
                  <Route path="/erp-modules/quality-management-perth" element={<LazyRoute Component={ErpMC_quality_management_perth} />} />
                  <Route path="/erp-modules/quality-management-doha" element={<LazyRoute Component={ErpMC_quality_management_doha} />} />
                  <Route path="/erp-modules/quality-management-kuala-lumpur" element={<LazyRoute Component={ErpMC_quality_management_kuala_lumpur} />} />
                  <Route path="/erp-modules/quality-management-jakarta" element={<LazyRoute Component={ErpMC_quality_management_jakarta} />} />
                  <Route path="/erp-modules/quality-management-lagos" element={<LazyRoute Component={ErpMC_quality_management_lagos} />} />
                  <Route path="/erp-modules/project-management-houston" element={<LazyRoute Component={ErpMC_project_management_houston} />} />
                  <Route path="/erp-modules/project-management-dubai" element={<LazyRoute Component={ErpMC_project_management_dubai} />} />
                  <Route path="/erp-modules/project-management-abu-dhabi" element={<LazyRoute Component={ErpMC_project_management_abu_dhabi} />} />
                  <Route path="/erp-modules/project-management-saudi-arabia" element={<LazyRoute Component={ErpMC_project_management_saudi_arabia} />} />
                  <Route path="/erp-modules/project-management-singapore" element={<LazyRoute Component={ErpMC_project_management_singapore} />} />
                  <Route path="/erp-modules/project-management-mumbai" element={<LazyRoute Component={ErpMC_project_management_mumbai} />} />
                  <Route path="/erp-modules/project-management-hyderabad" element={<LazyRoute Component={ErpMC_project_management_hyderabad} />} />
                  <Route path="/erp-modules/project-management-london" element={<LazyRoute Component={ErpMC_project_management_london} />} />
                  <Route path="/erp-modules/project-management-aberdeen" element={<LazyRoute Component={ErpMC_project_management_aberdeen} />} />
                  <Route path="/erp-modules/project-management-calgary" element={<LazyRoute Component={ErpMC_project_management_calgary} />} />
                  <Route path="/erp-modules/project-management-perth" element={<LazyRoute Component={ErpMC_project_management_perth} />} />
                  <Route path="/erp-modules/project-management-doha" element={<LazyRoute Component={ErpMC_project_management_doha} />} />
                  <Route path="/erp-modules/project-management-kuala-lumpur" element={<LazyRoute Component={ErpMC_project_management_kuala_lumpur} />} />
                  <Route path="/erp-modules/project-management-jakarta" element={<LazyRoute Component={ErpMC_project_management_jakarta} />} />
                  <Route path="/erp-modules/project-management-lagos" element={<LazyRoute Component={ErpMC_project_management_lagos} />} />
                  <Route path="/erp-modules/certification-tracking-houston" element={<LazyRoute Component={ErpMC_certification_tracking_houston} />} />
                  <Route path="/erp-modules/certification-tracking-dubai" element={<LazyRoute Component={ErpMC_certification_tracking_dubai} />} />
                  <Route path="/erp-modules/certification-tracking-abu-dhabi" element={<LazyRoute Component={ErpMC_certification_tracking_abu_dhabi} />} />
                  <Route path="/erp-modules/certification-tracking-saudi-arabia" element={<LazyRoute Component={ErpMC_certification_tracking_saudi_arabia} />} />
                  <Route path="/erp-modules/certification-tracking-singapore" element={<LazyRoute Component={ErpMC_certification_tracking_singapore} />} />
                  <Route path="/erp-modules/certification-tracking-mumbai" element={<LazyRoute Component={ErpMC_certification_tracking_mumbai} />} />
                  <Route path="/erp-modules/certification-tracking-hyderabad" element={<LazyRoute Component={ErpMC_certification_tracking_hyderabad} />} />
                  <Route path="/erp-modules/certification-tracking-london" element={<LazyRoute Component={ErpMC_certification_tracking_london} />} />
                  <Route path="/erp-modules/certification-tracking-aberdeen" element={<LazyRoute Component={ErpMC_certification_tracking_aberdeen} />} />
                  <Route path="/erp-modules/certification-tracking-calgary" element={<LazyRoute Component={ErpMC_certification_tracking_calgary} />} />
                  <Route path="/erp-modules/certification-tracking-perth" element={<LazyRoute Component={ErpMC_certification_tracking_perth} />} />
                  <Route path="/erp-modules/certification-tracking-doha" element={<LazyRoute Component={ErpMC_certification_tracking_doha} />} />
                  <Route path="/erp-modules/certification-tracking-kuala-lumpur" element={<LazyRoute Component={ErpMC_certification_tracking_kuala_lumpur} />} />
                  <Route path="/erp-modules/certification-tracking-jakarta" element={<LazyRoute Component={ErpMC_certification_tracking_jakarta} />} />
                  <Route path="/erp-modules/certification-tracking-lagos" element={<LazyRoute Component={ErpMC_certification_tracking_lagos} />} />
                  <Route path="/erp-modules/work-order-management-houston" element={<LazyRoute Component={ErpMC_work_order_management_houston} />} />
                  <Route path="/erp-modules/work-order-management-dubai" element={<LazyRoute Component={ErpMC_work_order_management_dubai} />} />
                  <Route path="/erp-modules/work-order-management-abu-dhabi" element={<LazyRoute Component={ErpMC_work_order_management_abu_dhabi} />} />
                  <Route path="/erp-modules/work-order-management-saudi-arabia" element={<LazyRoute Component={ErpMC_work_order_management_saudi_arabia} />} />
                  <Route path="/erp-modules/work-order-management-singapore" element={<LazyRoute Component={ErpMC_work_order_management_singapore} />} />
                  <Route path="/erp-modules/work-order-management-mumbai" element={<LazyRoute Component={ErpMC_work_order_management_mumbai} />} />
                  <Route path="/erp-modules/work-order-management-hyderabad" element={<LazyRoute Component={ErpMC_work_order_management_hyderabad} />} />
                  <Route path="/erp-modules/work-order-management-london" element={<LazyRoute Component={ErpMC_work_order_management_london} />} />
                  <Route path="/erp-modules/work-order-management-aberdeen" element={<LazyRoute Component={ErpMC_work_order_management_aberdeen} />} />
                  <Route path="/erp-modules/work-order-management-calgary" element={<LazyRoute Component={ErpMC_work_order_management_calgary} />} />
                  <Route path="/erp-modules/work-order-management-perth" element={<LazyRoute Component={ErpMC_work_order_management_perth} />} />
                  <Route path="/erp-modules/work-order-management-doha" element={<LazyRoute Component={ErpMC_work_order_management_doha} />} />
                  <Route path="/erp-modules/work-order-management-kuala-lumpur" element={<LazyRoute Component={ErpMC_work_order_management_kuala_lumpur} />} />
                  <Route path="/erp-modules/work-order-management-jakarta" element={<LazyRoute Component={ErpMC_work_order_management_jakarta} />} />
                  <Route path="/erp-modules/work-order-management-lagos" element={<LazyRoute Component={ErpMC_work_order_management_lagos} />} />
                  <Route path="/erp-modules/inspection-scheduling-houston" element={<LazyRoute Component={ErpMC_inspection_scheduling_houston} />} />
                  <Route path="/erp-modules/inspection-scheduling-dubai" element={<LazyRoute Component={ErpMC_inspection_scheduling_dubai} />} />
                  <Route path="/erp-modules/inspection-scheduling-abu-dhabi" element={<LazyRoute Component={ErpMC_inspection_scheduling_abu_dhabi} />} />
                  <Route path="/erp-modules/inspection-scheduling-saudi-arabia" element={<LazyRoute Component={ErpMC_inspection_scheduling_saudi_arabia} />} />
                  <Route path="/erp-modules/inspection-scheduling-singapore" element={<LazyRoute Component={ErpMC_inspection_scheduling_singapore} />} />
                  <Route path="/erp-modules/inspection-scheduling-mumbai" element={<LazyRoute Component={ErpMC_inspection_scheduling_mumbai} />} />
                  <Route path="/erp-modules/inspection-scheduling-hyderabad" element={<LazyRoute Component={ErpMC_inspection_scheduling_hyderabad} />} />
                  <Route path="/erp-modules/inspection-scheduling-london" element={<LazyRoute Component={ErpMC_inspection_scheduling_london} />} />
                  <Route path="/erp-modules/inspection-scheduling-aberdeen" element={<LazyRoute Component={ErpMC_inspection_scheduling_aberdeen} />} />
                  <Route path="/erp-modules/inspection-scheduling-calgary" element={<LazyRoute Component={ErpMC_inspection_scheduling_calgary} />} />
                  <Route path="/erp-modules/inspection-scheduling-perth" element={<LazyRoute Component={ErpMC_inspection_scheduling_perth} />} />
                  <Route path="/erp-modules/inspection-scheduling-doha" element={<LazyRoute Component={ErpMC_inspection_scheduling_doha} />} />
                  <Route path="/erp-modules/inspection-scheduling-kuala-lumpur" element={<LazyRoute Component={ErpMC_inspection_scheduling_kuala_lumpur} />} />
                  <Route path="/erp-modules/inspection-scheduling-jakarta" element={<LazyRoute Component={ErpMC_inspection_scheduling_jakarta} />} />
                  <Route path="/erp-modules/inspection-scheduling-lagos" element={<LazyRoute Component={ErpMC_inspection_scheduling_lagos} />} />
                  <Route path="/erp-modules/calibration-management-houston" element={<LazyRoute Component={ErpMC_calibration_management_houston} />} />
                  <Route path="/erp-modules/calibration-management-dubai" element={<LazyRoute Component={ErpMC_calibration_management_dubai} />} />
                  <Route path="/erp-modules/calibration-management-abu-dhabi" element={<LazyRoute Component={ErpMC_calibration_management_abu_dhabi} />} />
                  <Route path="/erp-modules/calibration-management-saudi-arabia" element={<LazyRoute Component={ErpMC_calibration_management_saudi_arabia} />} />
                  <Route path="/erp-modules/calibration-management-singapore" element={<LazyRoute Component={ErpMC_calibration_management_singapore} />} />
                  <Route path="/erp-modules/calibration-management-mumbai" element={<LazyRoute Component={ErpMC_calibration_management_mumbai} />} />
                  <Route path="/erp-modules/calibration-management-hyderabad" element={<LazyRoute Component={ErpMC_calibration_management_hyderabad} />} />
                  <Route path="/erp-modules/calibration-management-london" element={<LazyRoute Component={ErpMC_calibration_management_london} />} />
                  <Route path="/erp-modules/calibration-management-aberdeen" element={<LazyRoute Component={ErpMC_calibration_management_aberdeen} />} />
                  <Route path="/erp-modules/calibration-management-calgary" element={<LazyRoute Component={ErpMC_calibration_management_calgary} />} />
                  <Route path="/erp-modules/calibration-management-perth" element={<LazyRoute Component={ErpMC_calibration_management_perth} />} />
                  <Route path="/erp-modules/calibration-management-doha" element={<LazyRoute Component={ErpMC_calibration_management_doha} />} />
                  <Route path="/erp-modules/calibration-management-kuala-lumpur" element={<LazyRoute Component={ErpMC_calibration_management_kuala_lumpur} />} />
                  <Route path="/erp-modules/calibration-management-jakarta" element={<LazyRoute Component={ErpMC_calibration_management_jakarta} />} />
                  <Route path="/erp-modules/calibration-management-lagos" element={<LazyRoute Component={ErpMC_calibration_management_lagos} />} />
                  <Route path="/erp-modules/corrosion-tracking-houston" element={<LazyRoute Component={ErpMC_corrosion_tracking_houston} />} />
                  <Route path="/erp-modules/corrosion-tracking-dubai" element={<LazyRoute Component={ErpMC_corrosion_tracking_dubai} />} />
                  <Route path="/erp-modules/corrosion-tracking-abu-dhabi" element={<LazyRoute Component={ErpMC_corrosion_tracking_abu_dhabi} />} />
                  <Route path="/erp-modules/corrosion-tracking-saudi-arabia" element={<LazyRoute Component={ErpMC_corrosion_tracking_saudi_arabia} />} />
                  <Route path="/erp-modules/corrosion-tracking-singapore" element={<LazyRoute Component={ErpMC_corrosion_tracking_singapore} />} />
                  <Route path="/erp-modules/corrosion-tracking-mumbai" element={<LazyRoute Component={ErpMC_corrosion_tracking_mumbai} />} />
                  <Route path="/erp-modules/corrosion-tracking-hyderabad" element={<LazyRoute Component={ErpMC_corrosion_tracking_hyderabad} />} />
                  <Route path="/erp-modules/corrosion-tracking-london" element={<LazyRoute Component={ErpMC_corrosion_tracking_london} />} />
                  <Route path="/erp-modules/corrosion-tracking-aberdeen" element={<LazyRoute Component={ErpMC_corrosion_tracking_aberdeen} />} />
                  <Route path="/erp-modules/corrosion-tracking-calgary" element={<LazyRoute Component={ErpMC_corrosion_tracking_calgary} />} />
                  <Route path="/erp-modules/corrosion-tracking-perth" element={<LazyRoute Component={ErpMC_corrosion_tracking_perth} />} />
                  <Route path="/erp-modules/corrosion-tracking-doha" element={<LazyRoute Component={ErpMC_corrosion_tracking_doha} />} />
                  <Route path="/erp-modules/corrosion-tracking-kuala-lumpur" element={<LazyRoute Component={ErpMC_corrosion_tracking_kuala_lumpur} />} />
                  <Route path="/erp-modules/corrosion-tracking-jakarta" element={<LazyRoute Component={ErpMC_corrosion_tracking_jakarta} />} />
                  <Route path="/erp-modules/corrosion-tracking-lagos" element={<LazyRoute Component={ErpMC_corrosion_tracking_lagos} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-houston" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_houston} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-saudi-arabia" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_saudi_arabia} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-hyderabad" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_hyderabad} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-london" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_london} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-aberdeen" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_aberdeen} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-perth" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_perth} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-doha" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_doha} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_kuala_lumpur} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-jakarta" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_jakarta} />} />
                  <Route path="/erp-industries/ndt-inspection-companies-lagos" element={<LazyRoute Component={ErpIndCity_ndt_inspection_companies_lagos} />} />
                  <Route path="/erp-industries/calibration-laboratories-houston" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_houston} />} />
                  <Route path="/erp-industries/calibration-laboratories-dubai" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_dubai} />} />
                  <Route path="/erp-industries/calibration-laboratories-abu-dhabi" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_abu_dhabi} />} />
                  <Route path="/erp-industries/calibration-laboratories-saudi-arabia" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_saudi_arabia} />} />
                  <Route path="/erp-industries/calibration-laboratories-singapore" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_singapore} />} />
                  <Route path="/erp-industries/calibration-laboratories-mumbai" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_mumbai} />} />
                  <Route path="/erp-industries/calibration-laboratories-hyderabad" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_hyderabad} />} />
                  <Route path="/erp-industries/calibration-laboratories-london" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_london} />} />
                  <Route path="/erp-industries/calibration-laboratories-aberdeen" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_aberdeen} />} />
                  <Route path="/erp-industries/calibration-laboratories-calgary" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_calgary} />} />
                  <Route path="/erp-industries/calibration-laboratories-perth" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_perth} />} />
                  <Route path="/erp-industries/calibration-laboratories-doha" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_doha} />} />
                  <Route path="/erp-industries/calibration-laboratories-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_kuala_lumpur} />} />
                  <Route path="/erp-industries/calibration-laboratories-jakarta" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_jakarta} />} />
                  <Route path="/erp-industries/calibration-laboratories-lagos" element={<LazyRoute Component={ErpIndCity_calibration_laboratories_lagos} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-houston" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_houston} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-dubai" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_dubai} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-abu-dhabi" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_abu_dhabi} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-saudi-arabia" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_saudi_arabia} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-singapore" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_singapore} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-mumbai" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_mumbai} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-hyderabad" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_hyderabad} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-london" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_london} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-aberdeen" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_aberdeen} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-calgary" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_calgary} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-perth" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_perth} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-doha" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_doha} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_kuala_lumpur} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-jakarta" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_jakarta} />} />
                  <Route path="/erp-industries/welding-fabrication-shops-lagos" element={<LazyRoute Component={ErpIndCity_welding_fabrication_shops_lagos} />} />
                  <Route path="/erp-industries/marine-survey-companies-houston" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_houston} />} />
                  <Route path="/erp-industries/marine-survey-companies-dubai" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_dubai} />} />
                  <Route path="/erp-industries/marine-survey-companies-abu-dhabi" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_abu_dhabi} />} />
                  <Route path="/erp-industries/marine-survey-companies-saudi-arabia" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_saudi_arabia} />} />
                  <Route path="/erp-industries/marine-survey-companies-singapore" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_singapore} />} />
                  <Route path="/erp-industries/marine-survey-companies-mumbai" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_mumbai} />} />
                  <Route path="/erp-industries/marine-survey-companies-hyderabad" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_hyderabad} />} />
                  <Route path="/erp-industries/marine-survey-companies-london" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_london} />} />
                  <Route path="/erp-industries/marine-survey-companies-aberdeen" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_aberdeen} />} />
                  <Route path="/erp-industries/marine-survey-companies-calgary" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_calgary} />} />
                  <Route path="/erp-industries/marine-survey-companies-perth" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_perth} />} />
                  <Route path="/erp-industries/marine-survey-companies-doha" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_doha} />} />
                  <Route path="/erp-industries/marine-survey-companies-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_kuala_lumpur} />} />
                  <Route path="/erp-industries/marine-survey-companies-jakarta" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_jakarta} />} />
                  <Route path="/erp-industries/marine-survey-companies-lagos" element={<LazyRoute Component={ErpIndCity_marine_survey_companies_lagos} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-houston" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_houston} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-dubai" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_dubai} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-abu-dhabi" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_abu_dhabi} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-saudi-arabia" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_saudi_arabia} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-singapore" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_singapore} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-mumbai" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_mumbai} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-hyderabad" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_hyderabad} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-london" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_london} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-aberdeen" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_aberdeen} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-calgary" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_calgary} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-perth" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_perth} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-doha" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_doha} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_kuala_lumpur} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-jakarta" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_jakarta} />} />
                  <Route path="/erp-industries/pipeline-integrity-services-lagos" element={<LazyRoute Component={ErpIndCity_pipeline_integrity_services_lagos} />} />
                  <Route path="/erp-industries/aerospace-quality-control-houston" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_houston} />} />
                  <Route path="/erp-industries/aerospace-quality-control-dubai" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_dubai} />} />
                  <Route path="/erp-industries/aerospace-quality-control-abu-dhabi" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_abu_dhabi} />} />
                  <Route path="/erp-industries/aerospace-quality-control-saudi-arabia" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_saudi_arabia} />} />
                  <Route path="/erp-industries/aerospace-quality-control-singapore" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_singapore} />} />
                  <Route path="/erp-industries/aerospace-quality-control-mumbai" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_mumbai} />} />
                  <Route path="/erp-industries/aerospace-quality-control-hyderabad" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_hyderabad} />} />
                  <Route path="/erp-industries/aerospace-quality-control-london" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_london} />} />
                  <Route path="/erp-industries/aerospace-quality-control-aberdeen" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_aberdeen} />} />
                  <Route path="/erp-industries/aerospace-quality-control-calgary" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_calgary} />} />
                  <Route path="/erp-industries/aerospace-quality-control-perth" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_perth} />} />
                  <Route path="/erp-industries/aerospace-quality-control-doha" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_doha} />} />
                  <Route path="/erp-industries/aerospace-quality-control-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_kuala_lumpur} />} />
                  <Route path="/erp-industries/aerospace-quality-control-jakarta" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_jakarta} />} />
                  <Route path="/erp-industries/aerospace-quality-control-lagos" element={<LazyRoute Component={ErpIndCity_aerospace_quality_control_lagos} />} />
                  <Route path="/erp-industries/metrology-laboratories-houston" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_houston} />} />
                  <Route path="/erp-industries/metrology-laboratories-dubai" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_dubai} />} />
                  <Route path="/erp-industries/metrology-laboratories-abu-dhabi" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_abu_dhabi} />} />
                  <Route path="/erp-industries/metrology-laboratories-saudi-arabia" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_saudi_arabia} />} />
                  <Route path="/erp-industries/metrology-laboratories-singapore" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_singapore} />} />
                  <Route path="/erp-industries/metrology-laboratories-mumbai" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_mumbai} />} />
                  <Route path="/erp-industries/metrology-laboratories-hyderabad" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_hyderabad} />} />
                  <Route path="/erp-industries/metrology-laboratories-london" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_london} />} />
                  <Route path="/erp-industries/metrology-laboratories-aberdeen" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_aberdeen} />} />
                  <Route path="/erp-industries/metrology-laboratories-calgary" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_calgary} />} />
                  <Route path="/erp-industries/metrology-laboratories-perth" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_perth} />} />
                  <Route path="/erp-industries/metrology-laboratories-doha" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_doha} />} />
                  <Route path="/erp-industries/metrology-laboratories-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_kuala_lumpur} />} />
                  <Route path="/erp-industries/metrology-laboratories-jakarta" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_jakarta} />} />
                  <Route path="/erp-industries/metrology-laboratories-lagos" element={<LazyRoute Component={ErpIndCity_metrology_laboratories_lagos} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-houston" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_houston} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-dubai" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_dubai} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-abu-dhabi" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_abu_dhabi} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-saudi-arabia" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_saudi_arabia} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-singapore" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_singapore} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-mumbai" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_mumbai} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-hyderabad" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_hyderabad} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-london" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_london} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-aberdeen" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_aberdeen} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-calgary" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_calgary} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-perth" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_perth} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-doha" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_doha} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_kuala_lumpur} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-jakarta" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_jakarta} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection-lagos" element={<LazyRoute Component={ErpIndCity_industrial_coatings_inspection_lagos} />} />
                  <Route path="/erp-industries/construction-quality-assurance-houston" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_houston} />} />
                  <Route path="/erp-industries/construction-quality-assurance-dubai" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_dubai} />} />
                  <Route path="/erp-industries/construction-quality-assurance-abu-dhabi" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_abu_dhabi} />} />
                  <Route path="/erp-industries/construction-quality-assurance-saudi-arabia" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_saudi_arabia} />} />
                  <Route path="/erp-industries/construction-quality-assurance-singapore" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_singapore} />} />
                  <Route path="/erp-industries/construction-quality-assurance-mumbai" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_mumbai} />} />
                  <Route path="/erp-industries/construction-quality-assurance-hyderabad" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_hyderabad} />} />
                  <Route path="/erp-industries/construction-quality-assurance-london" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_london} />} />
                  <Route path="/erp-industries/construction-quality-assurance-aberdeen" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_aberdeen} />} />
                  <Route path="/erp-industries/construction-quality-assurance-calgary" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_calgary} />} />
                  <Route path="/erp-industries/construction-quality-assurance-perth" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_perth} />} />
                  <Route path="/erp-industries/construction-quality-assurance-doha" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_doha} />} />
                  <Route path="/erp-industries/construction-quality-assurance-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_kuala_lumpur} />} />
                  <Route path="/erp-industries/construction-quality-assurance-jakarta" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_jakarta} />} />
                  <Route path="/erp-industries/construction-quality-assurance-lagos" element={<LazyRoute Component={ErpIndCity_construction_quality_assurance_lagos} />} />
                  <Route path="/erp-industries/geotechnical-engineering-houston" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_houston} />} />
                  <Route path="/erp-industries/geotechnical-engineering-dubai" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_dubai} />} />
                  <Route path="/erp-industries/geotechnical-engineering-abu-dhabi" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_abu_dhabi} />} />
                  <Route path="/erp-industries/geotechnical-engineering-saudi-arabia" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_saudi_arabia} />} />
                  <Route path="/erp-industries/geotechnical-engineering-singapore" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_singapore} />} />
                  <Route path="/erp-industries/geotechnical-engineering-mumbai" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_mumbai} />} />
                  <Route path="/erp-industries/geotechnical-engineering-hyderabad" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_hyderabad} />} />
                  <Route path="/erp-industries/geotechnical-engineering-london" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_london} />} />
                  <Route path="/erp-industries/geotechnical-engineering-aberdeen" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_aberdeen} />} />
                  <Route path="/erp-industries/geotechnical-engineering-calgary" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_calgary} />} />
                  <Route path="/erp-industries/geotechnical-engineering-perth" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_perth} />} />
                  <Route path="/erp-industries/geotechnical-engineering-doha" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_doha} />} />
                  <Route path="/erp-industries/geotechnical-engineering-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_kuala_lumpur} />} />
                  <Route path="/erp-industries/geotechnical-engineering-jakarta" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_jakarta} />} />
                  <Route path="/erp-industries/geotechnical-engineering-lagos" element={<LazyRoute Component={ErpIndCity_geotechnical_engineering_lagos} />} />
                  <Route path="/erp-industries/environmental-testing-labs-houston" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_houston} />} />
                  <Route path="/erp-industries/environmental-testing-labs-dubai" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_dubai} />} />
                  <Route path="/erp-industries/environmental-testing-labs-abu-dhabi" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_abu_dhabi} />} />
                  <Route path="/erp-industries/environmental-testing-labs-saudi-arabia" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_saudi_arabia} />} />
                  <Route path="/erp-industries/environmental-testing-labs-singapore" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_singapore} />} />
                  <Route path="/erp-industries/environmental-testing-labs-mumbai" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_mumbai} />} />
                  <Route path="/erp-industries/environmental-testing-labs-hyderabad" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_hyderabad} />} />
                  <Route path="/erp-industries/environmental-testing-labs-london" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_london} />} />
                  <Route path="/erp-industries/environmental-testing-labs-aberdeen" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_aberdeen} />} />
                  <Route path="/erp-industries/environmental-testing-labs-calgary" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_calgary} />} />
                  <Route path="/erp-industries/environmental-testing-labs-perth" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_perth} />} />
                  <Route path="/erp-industries/environmental-testing-labs-doha" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_doha} />} />
                  <Route path="/erp-industries/environmental-testing-labs-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_kuala_lumpur} />} />
                  <Route path="/erp-industries/environmental-testing-labs-jakarta" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_jakarta} />} />
                  <Route path="/erp-industries/environmental-testing-labs-lagos" element={<LazyRoute Component={ErpIndCity_environmental_testing_labs_lagos} />} />
                  <Route path="/erp-industries/oilfield-services-houston" element={<LazyRoute Component={ErpIndCity_oilfield_services_houston} />} />
                  <Route path="/erp-industries/oilfield-services-dubai" element={<LazyRoute Component={ErpIndCity_oilfield_services_dubai} />} />
                  <Route path="/erp-industries/oilfield-services-abu-dhabi" element={<LazyRoute Component={ErpIndCity_oilfield_services_abu_dhabi} />} />
                  <Route path="/erp-industries/oilfield-services-saudi-arabia" element={<LazyRoute Component={ErpIndCity_oilfield_services_saudi_arabia} />} />
                  <Route path="/erp-industries/oilfield-services-singapore" element={<LazyRoute Component={ErpIndCity_oilfield_services_singapore} />} />
                  <Route path="/erp-industries/oilfield-services-mumbai" element={<LazyRoute Component={ErpIndCity_oilfield_services_mumbai} />} />
                  <Route path="/erp-industries/oilfield-services-hyderabad" element={<LazyRoute Component={ErpIndCity_oilfield_services_hyderabad} />} />
                  <Route path="/erp-industries/oilfield-services-london" element={<LazyRoute Component={ErpIndCity_oilfield_services_london} />} />
                  <Route path="/erp-industries/oilfield-services-aberdeen" element={<LazyRoute Component={ErpIndCity_oilfield_services_aberdeen} />} />
                  <Route path="/erp-industries/oilfield-services-calgary" element={<LazyRoute Component={ErpIndCity_oilfield_services_calgary} />} />
                  <Route path="/erp-industries/oilfield-services-perth" element={<LazyRoute Component={ErpIndCity_oilfield_services_perth} />} />
                  <Route path="/erp-industries/oilfield-services-doha" element={<LazyRoute Component={ErpIndCity_oilfield_services_doha} />} />
                  <Route path="/erp-industries/oilfield-services-kuala-lumpur" element={<LazyRoute Component={ErpIndCity_oilfield_services_kuala_lumpur} />} />
                  <Route path="/erp-industries/oilfield-services-jakarta" element={<LazyRoute Component={ErpIndCity_oilfield_services_jakarta} />} />
                  <Route path="/erp-industries/oilfield-services-lagos" element={<LazyRoute Component={ErpIndCity_oilfield_services_lagos} />} />
                  <Route path="/erp-modules/certification-tracking-for-ndt-inspection-companies" element={<LazyRoute Component={ErpCross_certification_tracking_for_ndt_inspection_companies} />} />
                  <Route path="/erp-modules/work-order-management-for-ndt-inspection-companies" element={<LazyRoute Component={ErpCross_work_order_management_for_ndt_inspection_companies} />} />
                  <Route path="/erp-modules/inspection-scheduling-for-ndt-inspection-companies" element={<LazyRoute Component={ErpCross_inspection_scheduling_for_ndt_inspection_companies} />} />
                  <Route path="/erp-modules/asset-management-for-ndt-inspection-companies" element={<LazyRoute Component={ErpCross_asset_management_for_ndt_inspection_companies} />} />
                  <Route path="/erp-modules/corrosion-tracking-for-ndt-inspection-companies" element={<LazyRoute Component={ErpCross_corrosion_tracking_for_ndt_inspection_companies} />} />
                  <Route path="/erp-modules/quality-management-for-ndt-inspection-companies" element={<LazyRoute Component={ErpCross_quality_management_for_ndt_inspection_companies} />} />
                  <Route path="/erp-modules/document-control-for-ndt-inspection-companies" element={<LazyRoute Component={ErpCross_document_control_for_ndt_inspection_companies} />} />
                  <Route path="/erp-modules/inventory-management-for-ndt-inspection-companies" element={<LazyRoute Component={ErpCross_inventory_management_for_ndt_inspection_companies} />} />
                  <Route path="/erp-modules/calibration-management-for-calibration-laboratories" element={<LazyRoute Component={ErpCross_calibration_management_for_calibration_laboratories} />} />
                  <Route path="/erp-modules/work-order-management-for-calibration-laboratories" element={<LazyRoute Component={ErpCross_work_order_management_for_calibration_laboratories} />} />
                  <Route path="/erp-modules/certification-tracking-for-calibration-laboratories" element={<LazyRoute Component={ErpCross_certification_tracking_for_calibration_laboratories} />} />
                  <Route path="/erp-modules/audit-management-for-calibration-laboratories" element={<LazyRoute Component={ErpCross_audit_management_for_calibration_laboratories} />} />
                  <Route path="/erp-modules/document-control-for-calibration-laboratories" element={<LazyRoute Component={ErpCross_document_control_for_calibration_laboratories} />} />
                  <Route path="/erp-modules/quality-management-for-calibration-laboratories" element={<LazyRoute Component={ErpCross_quality_management_for_calibration_laboratories} />} />
                  <Route path="/erp-modules/inventory-management-for-calibration-laboratories" element={<LazyRoute Component={ErpCross_inventory_management_for_calibration_laboratories} />} />
                  <Route path="/erp-modules/asset-management-for-calibration-laboratories" element={<LazyRoute Component={ErpCross_asset_management_for_calibration_laboratories} />} />
                  <Route path="/erp-modules/certification-tracking-for-welding-fabrication-shops" element={<LazyRoute Component={ErpCross_certification_tracking_for_welding_fabrication_shops} />} />
                  <Route path="/erp-modules/work-order-management-for-welding-fabrication-shops" element={<LazyRoute Component={ErpCross_work_order_management_for_welding_fabrication_shops} />} />
                  <Route path="/erp-modules/document-control-for-welding-fabrication-shops" element={<LazyRoute Component={ErpCross_document_control_for_welding_fabrication_shops} />} />
                  <Route path="/erp-modules/quality-management-for-welding-fabrication-shops" element={<LazyRoute Component={ErpCross_quality_management_for_welding_fabrication_shops} />} />
                  <Route path="/erp-modules/audit-management-for-welding-fabrication-shops" element={<LazyRoute Component={ErpCross_audit_management_for_welding_fabrication_shops} />} />
                  <Route path="/erp-modules/asset-management-for-welding-fabrication-shops" element={<LazyRoute Component={ErpCross_asset_management_for_welding_fabrication_shops} />} />
                  <Route path="/erp-modules/inventory-management-for-welding-fabrication-shops" element={<LazyRoute Component={ErpCross_inventory_management_for_welding_fabrication_shops} />} />
                  <Route path="/erp-modules/project-management-for-welding-fabrication-shops" element={<LazyRoute Component={ErpCross_project_management_for_welding_fabrication_shops} />} />
                  <Route path="/erp-modules/work-order-management-for-marine-survey-companies" element={<LazyRoute Component={ErpCross_work_order_management_for_marine_survey_companies} />} />
                  <Route path="/erp-modules/certification-tracking-for-marine-survey-companies" element={<LazyRoute Component={ErpCross_certification_tracking_for_marine_survey_companies} />} />
                  <Route path="/erp-modules/asset-management-for-marine-survey-companies" element={<LazyRoute Component={ErpCross_asset_management_for_marine_survey_companies} />} />
                  <Route path="/erp-modules/project-management-for-marine-survey-companies" element={<LazyRoute Component={ErpCross_project_management_for_marine_survey_companies} />} />
                  <Route path="/erp-modules/document-control-for-marine-survey-companies" element={<LazyRoute Component={ErpCross_document_control_for_marine_survey_companies} />} />
                  <Route path="/erp-modules/quality-management-for-marine-survey-companies" element={<LazyRoute Component={ErpCross_quality_management_for_marine_survey_companies} />} />
                  <Route path="/erp-modules/audit-management-for-marine-survey-companies" element={<LazyRoute Component={ErpCross_audit_management_for_marine_survey_companies} />} />
                  <Route path="/erp-modules/inventory-management-for-marine-survey-companies" element={<LazyRoute Component={ErpCross_inventory_management_for_marine_survey_companies} />} />
                  <Route path="/erp-modules/asset-management-for-pipeline-integrity-services" element={<LazyRoute Component={ErpCross_asset_management_for_pipeline_integrity_services} />} />
                  <Route path="/erp-modules/corrosion-tracking-for-pipeline-integrity-services" element={<LazyRoute Component={ErpCross_corrosion_tracking_for_pipeline_integrity_services} />} />
                  <Route path="/erp-modules/work-order-management-for-pipeline-integrity-services" element={<LazyRoute Component={ErpCross_work_order_management_for_pipeline_integrity_services} />} />
                  <Route path="/erp-modules/inspection-scheduling-for-pipeline-integrity-services" element={<LazyRoute Component={ErpCross_inspection_scheduling_for_pipeline_integrity_services} />} />
                  <Route path="/erp-modules/document-control-for-pipeline-integrity-services" element={<LazyRoute Component={ErpCross_document_control_for_pipeline_integrity_services} />} />
                  <Route path="/erp-modules/quality-management-for-pipeline-integrity-services" element={<LazyRoute Component={ErpCross_quality_management_for_pipeline_integrity_services} />} />
                  <Route path="/erp-modules/audit-management-for-pipeline-integrity-services" element={<LazyRoute Component={ErpCross_audit_management_for_pipeline_integrity_services} />} />
                  <Route path="/erp-modules/project-management-for-pipeline-integrity-services" element={<LazyRoute Component={ErpCross_project_management_for_pipeline_integrity_services} />} />
                  <Route path="/erp-modules/certification-tracking-for-aerospace-quality-control" element={<LazyRoute Component={ErpCross_certification_tracking_for_aerospace_quality_control} />} />
                  <Route path="/erp-modules/document-control-for-aerospace-quality-control" element={<LazyRoute Component={ErpCross_document_control_for_aerospace_quality_control} />} />
                  <Route path="/erp-modules/quality-management-for-aerospace-quality-control" element={<LazyRoute Component={ErpCross_quality_management_for_aerospace_quality_control} />} />
                  <Route path="/erp-modules/work-order-management-for-aerospace-quality-control" element={<LazyRoute Component={ErpCross_work_order_management_for_aerospace_quality_control} />} />
                  <Route path="/erp-modules/audit-management-for-aerospace-quality-control" element={<LazyRoute Component={ErpCross_audit_management_for_aerospace_quality_control} />} />
                  <Route path="/erp-modules/asset-management-for-aerospace-quality-control" element={<LazyRoute Component={ErpCross_asset_management_for_aerospace_quality_control} />} />
                  <Route path="/erp-modules/inventory-management-for-aerospace-quality-control" element={<LazyRoute Component={ErpCross_inventory_management_for_aerospace_quality_control} />} />
                  <Route path="/erp-modules/calibration-management-for-aerospace-quality-control" element={<LazyRoute Component={ErpCross_calibration_management_for_aerospace_quality_control} />} />
                  <Route path="/erp-modules/calibration-management-for-metrology-laboratories" element={<LazyRoute Component={ErpCross_calibration_management_for_metrology_laboratories} />} />
                  <Route path="/erp-modules/work-order-management-for-metrology-laboratories" element={<LazyRoute Component={ErpCross_work_order_management_for_metrology_laboratories} />} />
                  <Route path="/erp-modules/certification-tracking-for-metrology-laboratories" element={<LazyRoute Component={ErpCross_certification_tracking_for_metrology_laboratories} />} />
                  <Route path="/erp-modules/document-control-for-metrology-laboratories" element={<LazyRoute Component={ErpCross_document_control_for_metrology_laboratories} />} />
                  <Route path="/erp-modules/audit-management-for-metrology-laboratories" element={<LazyRoute Component={ErpCross_audit_management_for_metrology_laboratories} />} />
                  <Route path="/erp-modules/quality-management-for-metrology-laboratories" element={<LazyRoute Component={ErpCross_quality_management_for_metrology_laboratories} />} />
                  <Route path="/erp-modules/inventory-management-for-metrology-laboratories" element={<LazyRoute Component={ErpCross_inventory_management_for_metrology_laboratories} />} />
                  <Route path="/erp-modules/asset-management-for-metrology-laboratories" element={<LazyRoute Component={ErpCross_asset_management_for_metrology_laboratories} />} />
                  <Route path="/erp-modules/work-order-management-for-industrial-coatings-inspection" element={<LazyRoute Component={ErpCross_work_order_management_for_industrial_coatings_inspection} />} />
                  <Route path="/erp-modules/certification-tracking-for-industrial-coatings-inspection" element={<LazyRoute Component={ErpCross_certification_tracking_for_industrial_coatings_inspection} />} />
                  <Route path="/erp-modules/quality-management-for-industrial-coatings-inspection" element={<LazyRoute Component={ErpCross_quality_management_for_industrial_coatings_inspection} />} />
                  <Route path="/erp-modules/document-control-for-industrial-coatings-inspection" element={<LazyRoute Component={ErpCross_document_control_for_industrial_coatings_inspection} />} />
                  <Route path="/erp-modules/audit-management-for-industrial-coatings-inspection" element={<LazyRoute Component={ErpCross_audit_management_for_industrial_coatings_inspection} />} />
                  <Route path="/erp-modules/asset-management-for-industrial-coatings-inspection" element={<LazyRoute Component={ErpCross_asset_management_for_industrial_coatings_inspection} />} />
                  <Route path="/erp-modules/inventory-management-for-industrial-coatings-inspection" element={<LazyRoute Component={ErpCross_inventory_management_for_industrial_coatings_inspection} />} />
                  <Route path="/erp-modules/project-management-for-industrial-coatings-inspection" element={<LazyRoute Component={ErpCross_project_management_for_industrial_coatings_inspection} />} />
                  <Route path="/erp-modules/work-order-management-for-construction-quality-assurance" element={<LazyRoute Component={ErpCross_work_order_management_for_construction_quality_assurance} />} />
                  <Route path="/erp-modules/project-management-for-construction-quality-assurance" element={<LazyRoute Component={ErpCross_project_management_for_construction_quality_assurance} />} />
                  <Route path="/erp-modules/document-control-for-construction-quality-assurance" element={<LazyRoute Component={ErpCross_document_control_for_construction_quality_assurance} />} />
                  <Route path="/erp-modules/quality-management-for-construction-quality-assurance" element={<LazyRoute Component={ErpCross_quality_management_for_construction_quality_assurance} />} />
                  <Route path="/erp-modules/audit-management-for-construction-quality-assurance" element={<LazyRoute Component={ErpCross_audit_management_for_construction_quality_assurance} />} />
                  <Route path="/erp-modules/asset-management-for-construction-quality-assurance" element={<LazyRoute Component={ErpCross_asset_management_for_construction_quality_assurance} />} />
                  <Route path="/erp-modules/certification-tracking-for-construction-quality-assurance" element={<LazyRoute Component={ErpCross_certification_tracking_for_construction_quality_assurance} />} />
                  <Route path="/erp-modules/inventory-management-for-construction-quality-assurance" element={<LazyRoute Component={ErpCross_inventory_management_for_construction_quality_assurance} />} />
                  <Route path="/erp-modules/work-order-management-for-geotechnical-engineering" element={<LazyRoute Component={ErpCross_work_order_management_for_geotechnical_engineering} />} />
                  <Route path="/erp-modules/project-management-for-geotechnical-engineering" element={<LazyRoute Component={ErpCross_project_management_for_geotechnical_engineering} />} />
                  <Route path="/erp-modules/document-control-for-geotechnical-engineering" element={<LazyRoute Component={ErpCross_document_control_for_geotechnical_engineering} />} />
                  <Route path="/erp-modules/quality-management-for-geotechnical-engineering" element={<LazyRoute Component={ErpCross_quality_management_for_geotechnical_engineering} />} />
                  <Route path="/erp-modules/asset-management-for-geotechnical-engineering" element={<LazyRoute Component={ErpCross_asset_management_for_geotechnical_engineering} />} />
                  <Route path="/erp-modules/certification-tracking-for-geotechnical-engineering" element={<LazyRoute Component={ErpCross_certification_tracking_for_geotechnical_engineering} />} />
                  <Route path="/erp-modules/calibration-management-for-geotechnical-engineering" element={<LazyRoute Component={ErpCross_calibration_management_for_geotechnical_engineering} />} />
                  <Route path="/erp-modules/inventory-management-for-geotechnical-engineering" element={<LazyRoute Component={ErpCross_inventory_management_for_geotechnical_engineering} />} />
                  <Route path="/erp-modules/work-order-management-for-environmental-testing-labs" element={<LazyRoute Component={ErpCross_work_order_management_for_environmental_testing_labs} />} />
                  <Route path="/erp-modules/document-control-for-environmental-testing-labs" element={<LazyRoute Component={ErpCross_document_control_for_environmental_testing_labs} />} />
                  <Route path="/erp-modules/quality-management-for-environmental-testing-labs" element={<LazyRoute Component={ErpCross_quality_management_for_environmental_testing_labs} />} />
                  <Route path="/erp-modules/audit-management-for-environmental-testing-labs" element={<LazyRoute Component={ErpCross_audit_management_for_environmental_testing_labs} />} />
                  <Route path="/erp-modules/calibration-management-for-environmental-testing-labs" element={<LazyRoute Component={ErpCross_calibration_management_for_environmental_testing_labs} />} />
                  <Route path="/erp-modules/certification-tracking-for-environmental-testing-labs" element={<LazyRoute Component={ErpCross_certification_tracking_for_environmental_testing_labs} />} />
                  <Route path="/erp-modules/asset-management-for-environmental-testing-labs" element={<LazyRoute Component={ErpCross_asset_management_for_environmental_testing_labs} />} />
                  <Route path="/erp-modules/inventory-management-for-environmental-testing-labs" element={<LazyRoute Component={ErpCross_inventory_management_for_environmental_testing_labs} />} />
                  <Route path="/erp-modules/work-order-management-for-oilfield-services" element={<LazyRoute Component={ErpCross_work_order_management_for_oilfield_services} />} />
                  <Route path="/erp-modules/certification-tracking-for-oilfield-services" element={<LazyRoute Component={ErpCross_certification_tracking_for_oilfield_services} />} />
                  <Route path="/erp-modules/project-management-for-oilfield-services" element={<LazyRoute Component={ErpCross_project_management_for_oilfield_services} />} />
                  <Route path="/erp-modules/asset-management-for-oilfield-services" element={<LazyRoute Component={ErpCross_asset_management_for_oilfield_services} />} />
                  <Route path="/erp-modules/quality-management-for-oilfield-services" element={<LazyRoute Component={ErpCross_quality_management_for_oilfield_services} />} />
                  <Route path="/erp-modules/document-control-for-oilfield-services" element={<LazyRoute Component={ErpCross_document_control_for_oilfield_services} />} />
                  <Route path="/erp-modules/inventory-management-for-oilfield-services" element={<LazyRoute Component={ErpCross_inventory_management_for_oilfield_services} />} />
                  <Route path="/erp-modules/calibration-management-for-oilfield-services" element={<LazyRoute Component={ErpCross_calibration_management_for_oilfield_services} />} />
                  <Route path="/erp-modules/inventory-management" element={<LazyRoute Component={ErpMod_inventory_management} />} />
                  <Route path="/erp-modules/certification-tracking" element={<LazyRoute Component={ErpMod_certification_tracking} />} />
                  <Route path="/erp-modules/calibration-management" element={<LazyRoute Component={ErpMod_calibration_management} />} />
                  <Route path="/erp-modules/work-order-management" element={<LazyRoute Component={ErpMod_work_order_management} />} />
                  <Route path="/erp-modules/inspection-scheduling" element={<LazyRoute Component={ErpMod_inspection_scheduling} />} />
                  <Route path="/erp-modules/audit-management" element={<LazyRoute Component={ErpMod_audit_management} />} />
                  <Route path="/erp-modules/document-control" element={<LazyRoute Component={ErpMod_document_control} />} />
                  <Route path="/erp-modules/asset-management" element={<LazyRoute Component={ErpMod_asset_management} />} />
                  <Route path="/erp-modules/corrosion-tracking" element={<LazyRoute Component={ErpMod_corrosion_tracking} />} />
                  <Route path="/erp-modules/quality-management" element={<LazyRoute Component={ErpMod_quality_management} />} />
                  <Route path="/erp-modules/project-management" element={<LazyRoute Component={ErpMod_project_management} />} />
                  <Route path="/erp-industries/ndt-inspection-companies" element={<LazyRoute Component={ErpInd_ndt_inspection_companies} />} />
                  <Route path="/erp-industries/calibration-laboratories" element={<LazyRoute Component={ErpInd_calibration_laboratories} />} />
                  <Route path="/erp-industries/welding-fabrication-shops" element={<LazyRoute Component={ErpInd_welding_fabrication_shops} />} />
                  <Route path="/erp-industries/marine-survey-companies" element={<LazyRoute Component={ErpInd_marine_survey_companies} />} />
                  <Route path="/erp-industries/pipeline-integrity-services" element={<LazyRoute Component={ErpInd_pipeline_integrity_services} />} />
                  <Route path="/erp-industries/aerospace-quality-control" element={<LazyRoute Component={ErpInd_aerospace_quality_control} />} />
                  <Route path="/erp-industries/metrology-laboratories" element={<LazyRoute Component={ErpInd_metrology_laboratories} />} />
                  <Route path="/erp-industries/industrial-coatings-inspection" element={<LazyRoute Component={ErpInd_industrial_coatings_inspection} />} />
                  <Route path="/erp-industries/construction-quality-assurance" element={<LazyRoute Component={ErpInd_construction_quality_assurance} />} />
                  <Route path="/erp-industries/geotechnical-engineering" element={<LazyRoute Component={ErpInd_geotechnical_engineering} />} />
                  <Route path="/erp-industries/environmental-testing-labs" element={<LazyRoute Component={ErpInd_environmental_testing_labs} />} />
                  <Route path="/erp-industries/oilfield-services" element={<LazyRoute Component={ErpInd_oilfield_services} />} />
                  <Route path="/ndt-erp-accra" element={<LazyRoute Component={NDTErp_accra} />} />
                  <Route path="/ndt-erp-ahmedabad" element={<LazyRoute Component={NDTErp_ahmedabad} />} />
                  <Route path="/ndt-erp-algeria" element={<LazyRoute Component={NDTErp_algeria} />} />
                  <Route path="/ndt-erp-angola" element={<LazyRoute Component={NDTErp_angola} />} />
                  <Route path="/ndt-erp-argentina" element={<LazyRoute Component={NDTErp_argentina} />} />
                  <Route path="/ndt-erp-atlanta" element={<LazyRoute Component={NDTErp_atlanta} />} />
                  <Route path="/ndt-erp-austin" element={<LazyRoute Component={NDTErp_austin} />} />
                  <Route path="/ndt-erp-australia" element={<LazyRoute Component={NDTErp_australia} />} />
                  <Route path="/ndt-erp-bahrain" element={<LazyRoute Component={NDTErp_bahrain} />} />
                  <Route path="/ndt-erp-bangalore" element={<LazyRoute Component={NDTErp_bangalore} />} />
                  <Route path="/ndt-erp-bangkok" element={<LazyRoute Component={NDTErp_bangkok} />} />
                  <Route path="/ndt-erp-baton-rouge" element={<LazyRoute Component={NDTErp_baton_rouge} />} />
                  <Route path="/ndt-erp-beijing" element={<LazyRoute Component={NDTErp_beijing} />} />
                  <Route path="/ndt-erp-belgium" element={<LazyRoute Component={NDTErp_belgium} />} />
                  <Route path="/ndt-erp-bogota" element={<LazyRoute Component={NDTErp_bogota} />} />
                  <Route path="/ndt-erp-brazil" element={<LazyRoute Component={NDTErp_brazil} />} />
                  <Route path="/ndt-erp-brisbane" element={<LazyRoute Component={NDTErp_brisbane} />} />
                  <Route path="/ndt-erp-buenos-aires" element={<LazyRoute Component={NDTErp_buenos_aires} />} />
                  <Route path="/ndt-erp-cape-town" element={<LazyRoute Component={NDTErp_cape_town} />} />
                  <Route path="/ndt-erp-casablanca" element={<LazyRoute Component={NDTErp_casablanca} />} />
                  <Route path="/ndt-erp-chicago" element={<LazyRoute Component={NDTErp_chicago} />} />
                  <Route path="/ndt-erp-colombia" element={<LazyRoute Component={NDTErp_colombia} />} />
                  <Route path="/ndt-erp-colorado-springs" element={<LazyRoute Component={NDTErp_colorado_springs} />} />
                  <Route path="/ndt-erp-corpus-christi" element={<LazyRoute Component={NDTErp_corpus_christi} />} />
                  <Route path="/ndt-erp-dallas" element={<LazyRoute Component={NDTErp_dallas} />} />
                  <Route path="/ndt-erp-dammam" element={<LazyRoute Component={NDTErp_dammam} />} />
                  <Route path="/ndt-erp-delhi" element={<LazyRoute Component={NDTErp_delhi} />} />
                  <Route path="/ndt-erp-detroit" element={<LazyRoute Component={NDTErp_detroit} />} />
                  <Route path="/ndt-erp-egypt" element={<LazyRoute Component={NDTErp_egypt} />} />
                  <Route path="/ndt-erp-fort-worth" element={<LazyRoute Component={NDTErp_fort_worth} />} />
                  <Route path="/ndt-erp-france" element={<LazyRoute Component={NDTErp_france} />} />
                  <Route path="/ndt-erp-germany" element={<LazyRoute Component={NDTErp_germany} />} />
                  <Route path="/ndt-erp-ho-chi-minh" element={<LazyRoute Component={NDTErp_ho_chi_minh} />} />
                  <Route path="/ndt-erp-hong-kong" element={<LazyRoute Component={NDTErp_hong_kong} />} />
                  <Route path="/ndt-erp-huntsville" element={<LazyRoute Component={NDTErp_huntsville} />} />
                  <Route path="/ndt-erp-india" element={<LazyRoute Component={NDTErp_india} />} />
                  <Route path="/ndt-erp-indonesia" element={<LazyRoute Component={NDTErp_indonesia} />} />
                  <Route path="/ndt-erp-italy" element={<LazyRoute Component={NDTErp_italy} />} />
                  <Route path="/ndt-erp-jakarta" element={<LazyRoute Component={NDTErp_jakarta} />} />
                  <Route path="/ndt-erp-jamnagar" element={<LazyRoute Component={NDTErp_jamnagar} />} />
                  <Route path="/ndt-erp-japan" element={<LazyRoute Component={NDTErp_japan} />} />
                  <Route path="/ndt-erp-johannesburg" element={<LazyRoute Component={NDTErp_johannesburg} />} />
                  <Route path="/ndt-erp-kochi" element={<LazyRoute Component={NDTErp_kochi} />} />
                  <Route path="/ndt-erp-kolkata" element={<LazyRoute Component={NDTErp_kolkata} />} />
                  <Route path="/ndt-erp-lake-charles" element={<LazyRoute Component={NDTErp_lake_charles} />} />
                  <Route path="/ndt-erp-lima" element={<LazyRoute Component={NDTErp_lima} />} />
                  <Route path="/ndt-erp-los-angeles" element={<LazyRoute Component={NDTErp_los_angeles} />} />
                  <Route path="/ndt-erp-malaysia" element={<LazyRoute Component={NDTErp_malaysia} />} />
                  <Route path="/ndt-erp-manila" element={<LazyRoute Component={NDTErp_manila} />} />
                  <Route path="/ndt-erp-mexico-city" element={<LazyRoute Component={NDTErp_mexico_city} />} />
                  <Route path="/ndt-erp-nairobi" element={<LazyRoute Component={NDTErp_nairobi} />} />
                  <Route path="/ndt-erp-netherlands" element={<LazyRoute Component={NDTErp_netherlands} />} />
                  <Route path="/ndt-erp-new-york" element={<LazyRoute Component={NDTErp_new_york} />} />
                  <Route path="/ndt-erp-new-zealand" element={<LazyRoute Component={NDTErp_new_zealand} />} />
                  <Route path="/ndt-erp-nigeria" element={<LazyRoute Component={NDTErp_nigeria} />} />
                  <Route path="/ndt-erp-norfolk" element={<LazyRoute Component={NDTErp_norfolk} />} />
                  <Route path="/ndt-erp-norway" element={<LazyRoute Component={NDTErp_norway} />} />
                  <Route path="/ndt-erp-oklahoma-city" element={<LazyRoute Component={NDTErp_oklahoma_city} />} />
                  <Route path="/ndt-erp-oman" element={<LazyRoute Component={NDTErp_oman} />} />
                  <Route path="/ndt-erp-online" element={<LazyRoute Component={NDTErp_online} />} />
                  <Route path="/ndt-erp-orlando" element={<LazyRoute Component={NDTErp_orlando} />} />
                  <Route path="/ndt-erp-philadelphia" element={<LazyRoute Component={NDTErp_philadelphia} />} />
                  <Route path="/ndt-erp-philippines" element={<LazyRoute Component={NDTErp_philippines} />} />
                  <Route path="/ndt-erp-phoenix" element={<LazyRoute Component={NDTErp_phoenix} />} />
                  <Route path="/ndt-erp-pittsburgh" element={<LazyRoute Component={NDTErp_pittsburgh} />} />
                  <Route path="/ndt-erp-qatar" element={<LazyRoute Component={NDTErp_qatar} />} />
                  <Route path="/ndt-erp-raleigh" element={<LazyRoute Component={NDTErp_raleigh} />} />
                  <Route path="/ndt-erp-rio-de-janeiro" element={<LazyRoute Component={NDTErp_rio_de_janeiro} />} />
                  <Route path="/ndt-erp-sacramento" element={<LazyRoute Component={NDTErp_sacramento} />} />
                  <Route path="/ndt-erp-san-antonio" element={<LazyRoute Component={NDTErp_san_antonio} />} />
                  <Route path="/ndt-erp-san-francisco" element={<LazyRoute Component={NDTErp_san_francisco} />} />
                  <Route path="/ndt-erp-santiago" element={<LazyRoute Component={NDTErp_santiago} />} />
                  <Route path="/ndt-erp-sao-paulo" element={<LazyRoute Component={NDTErp_sao_paulo} />} />
                  <Route path="/ndt-erp-savannah" element={<LazyRoute Component={NDTErp_savannah} />} />
                  {/* === ERP/Training parity gap cities 2026-08-11 === */}
                  <Route path="/ndt-erp-wichita" element={<LazyRoute Component={NDTErp_wichita} />} />
                  <Route path="/ndt-erp-east-hartford" element={<LazyRoute Component={NDTErp_east_hartford} />} />
                  <Route path="/ndt-erp-north-charleston" element={<LazyRoute Component={NDTErp_north_charleston} />} />
                  <Route path="/ndt-erp-aiken" element={<LazyRoute Component={NDTErp_aiken} />} />
                  <Route path="/ndt-erp-pascagoula" element={<LazyRoute Component={NDTErp_pascagoula} />} />
                  <Route path="/ndt-erp-groton" element={<LazyRoute Component={NDTErp_groton} />} />
                  <Route path="/ndt-erp-bath-maine" element={<LazyRoute Component={NDTErp_bath_maine} />} />
                  <Route path="/ndt-erp-scotland" element={<LazyRoute Component={NDTErp_scotland} />} />
                  <Route path="/ndt-erp-seattle" element={<LazyRoute Component={NDTErp_seattle} />} />
                  <Route path="/ndt-erp-shanghai" element={<LazyRoute Component={NDTErp_shanghai} />} />
                  <Route path="/ndt-erp-shenzhen" element={<LazyRoute Component={NDTErp_shenzhen} />} />
                  <Route path="/ndt-erp-south-africa" element={<LazyRoute Component={NDTErp_south_africa} />} />
                  <Route path="/ndt-erp-south-korea" element={<LazyRoute Component={NDTErp_south_korea} />} />
                  <Route path="/ndt-erp-spain" element={<LazyRoute Component={NDTErp_spain} />} />
                  <Route path="/ndt-erp-taipei" element={<LazyRoute Component={NDTErp_taipei} />} />
                  <Route path="/ndt-erp-taiwan" element={<LazyRoute Component={NDTErp_taiwan} />} />
                  <Route path="/ndt-erp-thailand" element={<LazyRoute Component={NDTErp_thailand} />} />
                  <Route path="/ndt-erp-trinidad" element={<LazyRoute Component={NDTErp_trinidad} />} />
                  <Route path="/ndt-erp-uk" element={<LazyRoute Component={NDTErp_uk} />} />
                  <Route path="/ndt-erp-usa" element={<LazyRoute Component={NDTErp_usa} />} />
                  <Route path="/ndt-erp-vietnam" element={<LazyRoute Component={NDTErp_vietnam} />} />
                  <Route path="/ndt-erp-vizag" element={<LazyRoute Component={NDTErp_vizag} />} />
                  <Route path="/ndt-training-saudi-arabia" element={<LazyRoute Component={NDTTrainingSaudiArabia} />} />
                  <Route path="/ndt-training-india" element={<LazyRoute Component={NDTTrainingIndia} />} />
                  <Route path="/ndt-training-online" element={<LazyRoute Component={NDTTrainingOnline} />} />
                  <Route path="/ndt-school" element={<LazyRoute Component={NdtSchool} />} />
                  <Route path="/compare/ge-predix-alternatives" element={<LazyRoute Component={GePredixAlternatives} />} />
                  {/* === industry x city x region training matrix 2026-08-16 === */}
                  {Object.keys(ITM_IND).filter((ind) => !ITM_IND[ind].cellOnly).map((ind) => (
                    <Route key={`itm-n-${ind}`} path={`/${ind}-ndt-training`} element={<LazyRoute Component={IndustryTrainingPage} componentProps={{ kind: "national", slug: ind }} />} />
                  ))}
                  {Object.keys(ITM_CELLS).map((key) => (
                    <Route key={`itm-c-${key}`} path={`/${key.split("|")[0]}-ndt-training-${key.split("|")[1]}`} element={<LazyRoute Component={IndustryTrainingPage} componentProps={{ kind: "cell", slug: key }} />} />
                  ))}
                  {Object.keys(ITM_REGIONS).map((reg) => (
                    <Route key={`itm-r-${reg}`} path={`/ndt-training-${reg}`} element={<LazyRoute Component={IndustryTrainingPage} componentProps={{ kind: "region", slug: reg }} />} />
                  ))}
                  {/* === consulting x industry nationals 2026-08-16 === */}
                  {Object.keys(CIM_IND).map((ind) => (
                    <Route key={`cim-${ind}`} path={`/consulting/${ind}-ndt-consulting`} element={<LazyRoute Component={ConsultingIndustryPage} componentProps={{ slug: ind }} />} />
                  ))}
                  {/* Product/Solution Pages */}
                  <Route path="/digital-twins-oil-gas-assets" element={<LazyRoute Component={DigitalTwinsOilGasAssets} />} />
                  <Route path="/consulting/ndt-consulting-level-iii" element={<LazyRoute Component={NDTConsultingLevelIII} />} />
                  <Route path="/ndt-connect-platform" element={<LazyRoute Component={NDTConnectPlatform} />} />
                  <Route path="/ndt-erp-solution" element={<LazyRoute Component={NDTERPSolution} />} />
                  {/* NDT Reporting Software — city pages */}
                  <Route path="/ndt-reporting-houston" element={<LazyRoute Component={NDTReportingHouston} />} />
                  <Route path="/ndt-reporting-dubai" element={<LazyRoute Component={NDTReportingDubai} />} />
                  <Route path="/ndt-reporting-abu-dhabi" element={<LazyRoute Component={NDTReportingAbuDhabi} />} />
                  <Route path="/ndt-reporting-saudi-arabia" element={<LazyRoute Component={NDTReportingSaudiArabia} />} />
                  <Route path="/ndt-reporting-calgary" element={<LazyRoute Component={NDTReportingCalgary} />} />
                  <Route path="/ndt-reporting-singapore" element={<LazyRoute Component={NDTReportingSingapore} />} />
                  <Route path="/ndt-reporting-mumbai" element={<LazyRoute Component={NDTReportingMumbai} />} />
                  <Route path="/ndt-reporting-london" element={<LazyRoute Component={NDTReportingLondon} />} />
                  <Route path="/ndt-reporting-perth" element={<LazyRoute Component={NDTReportingPerth} />} />
                  <Route path="/ndt-reporting-doha" element={<LazyRoute Component={NDTReportingDoha} />} />
                  <Route path="/ndt-reporting-kuwait" element={<LazyRoute Component={NDTReportingKuwait} />} />
                  <Route path="/ndt-reporting-muscat" element={<LazyRoute Component={NDTReportingMuscat} />} />
                  <Route path="/ndt-reporting-hyderabad" element={<LazyRoute Component={NDTReportingHyderabad} />} />
                  <Route path="/ndt-reporting-chennai" element={<LazyRoute Component={NDTReportingChennai} />} />
                  <Route path="/ndt-reporting-kuala-lumpur" element={<LazyRoute Component={NDTReportingKualaLumpur} />} />
                  <Route path="/ndt-reporting-lagos" element={<LazyRoute Component={NDTReportingLagos} />} />
                  <Route path="/ndt-reporting-new-orleans" element={<LazyRoute Component={NDTReportingNewOrleans} />} />
                  <Route path="/ndt-reporting-denver" element={<LazyRoute Component={NDTReportingDenver} />} />
                  <Route path="/ndt-reporting-aberdeen" element={<LazyRoute Component={NDTReportingAberdeen} />} />
                  <Route path="/ndt-reporting-oslo" element={<LazyRoute Component={NDTReportingOslo} />} />
                  <Route path="/ndt-reporting-rotterdam" element={<LazyRoute Component={NDTReportingRotterdam} />} />
                  <Route path="/ndt-reporting-manama" element={<LazyRoute Component={NDTReportingManama} />} />
                  <Route path="/ndt-reporting-odessa" element={<LazyRoute Component={NDTReportingOdessa} />} />
                  <Route path="/ndt-reporting-bergen" element={<LazyRoute Component={NDTReportingBergen} />} />
                  <Route path="/ndt-reporting-ras-al-khaimah" element={<LazyRoute Component={NDTReportingRasAlKhaimah} />} />
                  {/* Location Consulting Pages */}
                  <Route path="/consulting/ndt-consulting-houston" element={<LazyRoute Component={NDTConsultingHouston} />} />
                  <Route path="/consulting/ndt-consulting-los-angeles" element={<LazyRoute Component={NDTConsultingLosAngeles} />} />
                  <Route path="/consulting/ndt-consulting-new-orleans" element={<LazyRoute Component={NDTConsultingNewOrleans} />} />
                  <Route path="/consulting/ndt-consulting-denver" element={<LazyRoute Component={NDTConsultingDenver} />} />
                  <Route path="/consulting/ndt-consulting-chicago" element={<LazyRoute Component={NDTConsultingChicago} />} />
                  <Route path="/consulting/ndt-consulting-dubai" element={<LazyRoute Component={NDTConsultingDubai} />} />
                  <Route path="/consulting/ndt-consulting-saudi-arabia" element={<LazyRoute Component={NDTConsultingSaudiArabia} />} />
                  <Route path="/consulting/ndt-consulting-qatar" element={<LazyRoute Component={NDTConsultingQatar} />} />
                  <Route path="/consulting/ndt-consulting-kuwait" element={<LazyRoute Component={NDTConsultingKuwait} />} />
                  <Route path="/consulting/ndt-consulting-abu-dhabi" element={<LazyRoute Component={NDTConsultingAbuDhabi} />} />
                  <Route path="/consulting/ndt-consulting-mumbai" element={<LazyRoute Component={NDTConsultingMumbai} />} />
                  <Route path="/consulting/ndt-consulting-chennai" element={<LazyRoute Component={NDTConsultingChennai} />} />
                  <Route path="/consulting/ndt-consulting-bangalore" element={<LazyRoute Component={NDTConsultingBangalore} />} />
                  <Route path="/consulting/ndt-consulting-delhi" element={<LazyRoute Component={NDTConsultingDelhi} />} />
                  <Route path="/consulting/ndt-consulting-singapore" element={<LazyRoute Component={NDTConsultingSingapore} />} />
                  <Route path="/consulting/ndt-consulting-uk" element={<LazyRoute Component={NDTConsultingUK} />} />
                  <Route path="/consulting/ndt-consulting-norway" element={<LazyRoute Component={NDTConsultingNorway} />} />
                  <Route path="/consulting/ndt-consulting-calgary" element={<LazyRoute Component={NDTConsultingCalgary} />} />
                  {/* Additional Location Consulting Pages (50 new) */}
                  <Route path="/consulting/ndt-consulting-seattle" element={<LazyRoute Component={NDTConsultingSeattle} />} />
                  <Route path="/consulting/ndt-consulting-dallas" element={<LazyRoute Component={NDTConsultingDallas} />} />
                  <Route path="/consulting/ndt-consulting-phoenix" element={<LazyRoute Component={NDTConsultingPhoenix} />} />
                  <Route path="/consulting/ndt-consulting-philadelphia" element={<LazyRoute Component={NDTConsultingPhiladelphia} />} />
                  <Route path="/consulting/ndt-consulting-san-francisco" element={<LazyRoute Component={NDTConsultingSanFrancisco} />} />
                  <Route path="/consulting/ndt-consulting-detroit" element={<LazyRoute Component={NDTConsultingDetroit} />} />
                  <Route path="/consulting/ndt-consulting-pittsburgh" element={<LazyRoute Component={NDTConsultingPittsburgh} />} />
                  <Route path="/consulting/ndt-consulting-baton-rouge" element={<LazyRoute Component={NDTConsultingBatonRouge} />} />
                  <Route path="/consulting/ndt-consulting-corpus-christi" element={<LazyRoute Component={NDTConsultingCorpusChristi} />} />
                  <Route path="/consulting/ndt-consulting-tulsa" element={<LazyRoute Component={NDTConsultingTulsa} />} />
                  <Route path="/consulting/ndt-consulting-beaumont" element={<LazyRoute Component={NDTConsultingBeaumont} />} />
                  {/* 15 New US City Consulting Routes */}
                  <Route path="/consulting/ndt-consulting-austin" element={<LazyRoute Component={NDTConsultingAustin} />} />
                  <Route path="/consulting/ndt-consulting-san-antonio" element={<LazyRoute Component={NDTConsultingSanAntonio} />} />
                  <Route path="/consulting/ndt-consulting-fort-worth" element={<LazyRoute Component={NDTConsultingFortWorth} />} />
                  <Route path="/consulting/ndt-consulting-midland" element={<LazyRoute Component={NDTConsultingMidland} />} />
                  <Route path="/consulting/ndt-consulting-sacramento" element={<LazyRoute Component={NDTConsultingSacramento} />} />
                  <Route path="/consulting/ndt-consulting-orlando" element={<LazyRoute Component={NDTConsultingOrlando} />} />
                  <Route path="/consulting/ndt-consulting-norfolk" element={<LazyRoute Component={NDTConsultingNorfolk} />} />
                  <Route path="/consulting/ndt-consulting-huntsville" element={<LazyRoute Component={NDTConsultingHuntsville} />} />
                  <Route path="/consulting/ndt-consulting-mobile" element={<LazyRoute Component={NDTConsultingMobile} />} />
                  <Route path="/consulting/ndt-consulting-oklahoma-city" element={<LazyRoute Component={NDTConsultingOklahomaCity} />} />
                  <Route path="/consulting/ndt-consulting-colorado-springs" element={<LazyRoute Component={NDTConsultingColoradoSprings} />} />
                  <Route path="/consulting/ndt-consulting-savannah" element={<LazyRoute Component={NDTConsultingSavannah} />} />
                  <Route path="/consulting/ndt-consulting-raleigh" element={<LazyRoute Component={NDTConsultingRaleigh} />} />
                  <Route path="/consulting/ndt-consulting-nashville" element={<LazyRoute Component={NDTConsultingNashville} />} />
                  <Route path="/consulting/ndt-consulting-lake-charles" element={<LazyRoute Component={NDTConsultingLakeCharles} />} />
                  {/* 20 US State Consulting Routes */}
                  <Route path="/ndt-consulting-texas" element={<LazyRoute Component={NDTConsultingTexasState} />} />
                  <Route path="/ndt-consulting-california" element={<LazyRoute Component={NDTConsultingCaliforniaState} />} />
                  <Route path="/ndt-consulting-louisiana" element={<LazyRoute Component={NDTConsultingLouisianaState} />} />
                  <Route path="/ndt-consulting-ohio" element={<LazyRoute Component={NDTConsultingOhioState} />} />
                  <Route path="/ndt-consulting-pennsylvania" element={<LazyRoute Component={NDTConsultingPennsylvaniaState} />} />
                  <Route path="/ndt-consulting-colorado" element={<LazyRoute Component={NDTConsultingColoradoState} />} />
                  <Route path="/ndt-consulting-michigan" element={<LazyRoute Component={NDTConsultingMichiganState} />} />
                  <Route path="/ndt-consulting-illinois" element={<LazyRoute Component={NDTConsultingIllinoisState} />} />
                  <Route path="/ndt-consulting-new-york-state" element={<LazyRoute Component={NDTConsultingNewYorkState} />} />
                  <Route path="/ndt-consulting-florida" element={<LazyRoute Component={NDTConsultingFloridaState} />} />
                  <Route path="/ndt-consulting-washington" element={<LazyRoute Component={NDTConsultingWashingtonState} />} />
                  <Route path="/ndt-consulting-georgia" element={<LazyRoute Component={NDTConsultingGeorgiaState} />} />
                  <Route path="/ndt-consulting-new-jersey" element={<LazyRoute Component={NDTConsultingNewJerseyState} />} />
                  <Route path="/ndt-consulting-north-carolina" element={<LazyRoute Component={NDTConsultingNorthCarolinaState} />} />
                  <Route path="/ndt-consulting-virginia" element={<LazyRoute Component={NDTConsultingVirginiaState} />} />
                  <Route path="/ndt-consulting-tennessee" element={<LazyRoute Component={NDTConsultingTennesseeState} />} />
                  <Route path="/ndt-consulting-alabama" element={<LazyRoute Component={NDTConsultingAlabamaState} />} />
                  <Route path="/ndt-consulting-oklahoma" element={<LazyRoute Component={NDTConsultingOklahomaState} />} />
                  <Route path="/ndt-consulting-minnesota" element={<LazyRoute Component={NDTConsultingMinnesotaState} />} />
                  <Route path="/ndt-consulting-wisconsin" element={<LazyRoute Component={NDTConsultingWisconsinState} />} />
                  <Route path="/ndt-consulting-arkansas" element={<LazyRoute Component={NDTConsultingArkansasState} />} />
                  <Route path="/ndt-consulting-connecticut" element={<LazyRoute Component={NDTConsultingConnecticutState} />} />
                  <Route path="/ndt-consulting-delaware" element={<LazyRoute Component={NDTConsultingDelawareState} />} />
                  <Route path="/ndt-consulting-hawaii" element={<LazyRoute Component={NDTConsultingHawaiiState} />} />
                  <Route path="/ndt-consulting-idaho" element={<LazyRoute Component={NDTConsultingIdahoState} />} />
                  <Route path="/ndt-consulting-iowa" element={<LazyRoute Component={NDTConsultingIowaState} />} />
                  <Route path="/ndt-consulting-kansas" element={<LazyRoute Component={NDTConsultingKansasState} />} />
                  <Route path="/ndt-consulting-maine" element={<LazyRoute Component={NDTConsultingMaineState} />} />
                  <Route path="/ndt-consulting-mississippi" element={<LazyRoute Component={NDTConsultingMississippiState} />} />
                  <Route path="/ndt-consulting-nebraska" element={<LazyRoute Component={NDTConsultingNebraskaState} />} />
                  <Route path="/ndt-consulting-nevada" element={<LazyRoute Component={NDTConsultingNevadaState} />} />
                  <Route path="/ndt-consulting-new-hampshire" element={<LazyRoute Component={NDTConsultingNewHampshireState} />} />
                  <Route path="/ndt-consulting-new-mexico" element={<LazyRoute Component={NDTConsultingNewMexicoState} />} />
                  <Route path="/ndt-consulting-rhode-island" element={<LazyRoute Component={NDTConsultingRhodeIslandState} />} />
                  <Route path="/ndt-consulting-south-carolina" element={<LazyRoute Component={NDTConsultingSouthCarolinaState} />} />
                  <Route path="/ndt-consulting-south-dakota" element={<LazyRoute Component={NDTConsultingSouthDakotaState} />} />
                  <Route path="/ndt-consulting-vermont" element={<LazyRoute Component={NDTConsultingVermontState} />} />
                  <Route path="/ndt-consulting-west-virginia" element={<LazyRoute Component={NDTConsultingWestVirginiaState} />} />

                  <Route path="/consulting/ndt-consulting-bahrain" element={<LazyRoute Component={NDTConsultingBahrain} />} />
                  <Route path="/consulting/ndt-consulting-oman" element={<LazyRoute Component={NDTConsultingOman} />} />
                  <Route path="/consulting/ndt-consulting-jubail" element={<LazyRoute Component={NDTConsultingJubail} />} />
                  <Route path="/consulting/ndt-consulting-yanbu" element={<LazyRoute Component={NDTConsultingYanbu} />} />
                  <Route path="/consulting/ndt-consulting-dammam" element={<LazyRoute Component={NDTConsultingDammam} />} />
                  <Route path="/consulting/ndt-consulting-kolkata" element={<LazyRoute Component={NDTConsultingKolkata} />} />
                  <Route path="/consulting/ndt-consulting-ahmedabad" element={<LazyRoute Component={NDTConsultingAhmedabad} />} />
                  <Route path="/consulting/ndt-consulting-jamnagar" element={<LazyRoute Component={NDTConsultingJamnagar} />} />
                  <Route path="/consulting/ndt-consulting-vizag" element={<LazyRoute Component={NDTConsultingVizag} />} />
                  <Route path="/consulting/ndt-consulting-kochi" element={<LazyRoute Component={NDTConsultingKochi} />} />
                  <Route path="/consulting/ndt-consulting-malaysia" element={<LazyRoute Component={NDTConsultingMalaysia} />} />
                  <Route path="/consulting/ndt-consulting-indonesia" element={<LazyRoute Component={NDTConsultingIndonesia} />} />
                  <Route path="/consulting/ndt-consulting-thailand" element={<LazyRoute Component={NDTConsultingThailand} />} />
                  <Route path="/consulting/ndt-consulting-vietnam" element={<LazyRoute Component={NDTConsultingVietnam} />} />
                  <Route path="/consulting/ndt-consulting-philippines" element={<LazyRoute Component={NDTConsultingPhilippines} />} />
                  <Route path="/consulting/ndt-consulting-south-korea" element={<LazyRoute Component={NDTConsultingSouthKorea} />} />
                  <Route path="/consulting/ndt-consulting-japan" element={<LazyRoute Component={NDTConsultingJapan} />} />
                  <Route path="/consulting/ndt-consulting-taiwan" element={<LazyRoute Component={NDTConsultingTaiwan} />} />
                  <Route path="/consulting/ndt-consulting-australia" element={<LazyRoute Component={NDTConsultingAustralia} />} />
                  <Route path="/consulting/ndt-consulting-new-zealand" element={<LazyRoute Component={NDTConsultingNewZealand} />} />
                  <Route path="/consulting/ndt-consulting-germany" element={<LazyRoute Component={NDTConsultingGermany} />} />
                  <Route path="/consulting/ndt-consulting-netherlands" element={<LazyRoute Component={NDTConsultingNetherlands} />} />
                  <Route path="/consulting/ndt-consulting-france" element={<LazyRoute Component={NDTConsultingFrance} />} />
                  <Route path="/consulting/ndt-consulting-italy" element={<LazyRoute Component={NDTConsultingItaly} />} />
                  <Route path="/consulting/ndt-consulting-spain" element={<LazyRoute Component={NDTConsultingSpain} />} />
                  <Route path="/consulting/ndt-consulting-belgium" element={<LazyRoute Component={NDTConsultingBelgium} />} />
                  <Route path="/consulting/ndt-consulting-scotland" element={<LazyRoute Component={NDTConsultingScotland} />} />
                  <Route path="/consulting/ndt-consulting-aberdeen" element={<LazyRoute Component={NDTConsultingAberdeen} />} />
                  <Route path="/consulting/ndt-consulting-edmonton" element={<LazyRoute Component={NDTConsultingEdmonton} />} />
                  <Route path="/consulting/ndt-consulting-toronto" element={<LazyRoute Component={NDTConsultingToronto} />} />
                  <Route path="/consulting/ndt-consulting-vancouver" element={<LazyRoute Component={NDTConsultingVancouver} />} />
                  <Route path="/consulting/ndt-consulting-mexico-city" element={<LazyRoute Component={NDTConsultingMexicoCity} />} />
                  <Route path="/consulting/ndt-consulting-brazil" element={<LazyRoute Component={NDTConsultingBrazil} />} />
                  <Route path="/consulting/ndt-consulting-argentina" element={<LazyRoute Component={NDTConsultingArgentina} />} />
                  <Route path="/consulting/ndt-consulting-colombia" element={<LazyRoute Component={NDTConsultingColombia} />} />
                  <Route path="/consulting/ndt-consulting-trinidad" element={<LazyRoute Component={NDTConsultingTrinidad} />} />
                  <Route path="/consulting/ndt-consulting-nigeria" element={<LazyRoute Component={NDTConsultingNigeria} />} />
                  <Route path="/consulting/ndt-consulting-south-africa" element={<LazyRoute Component={NDTConsultingSouthAfrica} />} />
                  <Route path="/consulting/ndt-consulting-egypt" element={<LazyRoute Component={NDTConsultingEgypt} />} />
                  <Route path="/consulting/ndt-consulting-angola" element={<LazyRoute Component={NDTConsultingAngola} />} />
                  <Route path="/consulting/ndt-consulting-algeria" element={<LazyRoute Component={NDTConsultingAlgeria} />} />
                  {/* New City Consulting Routes */}
                  <Route path="/consulting/ndt-consulting-perth" element={<LazyRoute Component={NDTConsultingPerth} />} />
                  <Route path="/consulting/ndt-consulting-melbourne" element={<LazyRoute Component={NDTConsultingMelbourne} />} />
                  <Route path="/consulting/ndt-consulting-sydney" element={<LazyRoute Component={NDTConsultingSydney} />} />
                  <Route path="/consulting/ndt-consulting-brisbane" element={<LazyRoute Component={NDTConsultingBrisbane} />} />
                  <Route path="/consulting/ndt-consulting-beijing" element={<LazyRoute Component={NDTConsultingBeijing} />} />
                  <Route path="/consulting/ndt-consulting-shanghai" element={<LazyRoute Component={NDTConsultingShanghai} />} />
                  <Route path="/consulting/ndt-consulting-shenzhen" element={<LazyRoute Component={NDTConsultingShenzhen} />} />
                  <Route path="/consulting/ndt-consulting-hong-kong" element={<LazyRoute Component={NDTConsultingHongKong} />} />
                  <Route path="/consulting/ndt-consulting-taipei" element={<LazyRoute Component={NDTConsultingTaipei} />} />
                  <Route path="/consulting/ndt-consulting-manila" element={<LazyRoute Component={NDTConsultingManila} />} />
                  <Route path="/consulting/ndt-consulting-jakarta" element={<LazyRoute Component={NDTConsultingJakarta} />} />
                  <Route path="/consulting/ndt-consulting-bangkok" element={<LazyRoute Component={NDTConsultingBangkok} />} />
                  <Route path="/consulting/ndt-consulting-ho-chi-minh" element={<LazyRoute Component={NDTConsultingHoChiMinh} />} />
                  <Route path="/consulting/ndt-consulting-sao-paulo" element={<LazyRoute Component={NDTConsultingSaoPaulo} />} />
                  <Route path="/consulting/ndt-consulting-rio-de-janeiro" element={<LazyRoute Component={NDTConsultingRioDeJaneiro} />} />
                  <Route path="/consulting/ndt-consulting-buenos-aires" element={<LazyRoute Component={NDTConsultingBuenosAires} />} />
                  <Route path="/consulting/ndt-consulting-bogota" element={<LazyRoute Component={NDTConsultingBogota} />} />
                  <Route path="/consulting/ndt-consulting-lima" element={<LazyRoute Component={NDTConsultingLima} />} />
                  <Route path="/consulting/ndt-consulting-santiago" element={<LazyRoute Component={NDTConsultingSantiago} />} />
                  <Route path="/consulting/ndt-consulting-lagos" element={<LazyRoute Component={NDTConsultingLagos} />} />
                  <Route path="/consulting/ndt-consulting-johannesburg" element={<LazyRoute Component={NDTConsultingJohannesburg} />} />
                  <Route path="/consulting/ndt-consulting-cape-town" element={<LazyRoute Component={NDTConsultingCapeTown} />} />
                  <Route path="/consulting/ndt-consulting-nairobi" element={<LazyRoute Component={NDTConsultingNairobi} />} />
                  <Route path="/consulting/ndt-consulting-accra" element={<LazyRoute Component={NDTConsultingAccra} />} />
                  <Route path="/consulting/ndt-consulting-casablanca" element={<LazyRoute Component={NDTConsultingCasablanca} />} />

                  {/* === Consulting expansion 2026-05-24 === */}
                  <Route path="/consulting/ndt-consulting-riyadh" element={<LazyRoute Component={NDTConsultingRiyadh} />} />
                  <Route path="/consulting/ndt-consulting-khobar" element={<LazyRoute Component={NDTConsultingKhobar} />} />
                  <Route path="/consulting/ndt-consulting-ras-tanura" element={<LazyRoute Component={NDTConsultingRasTanura} />} />
                  <Route path="/consulting/ndt-consulting-jebel-ali" element={<LazyRoute Component={NDTConsultingJebelAli} />} />
                  <Route path="/consulting/ndt-consulting-mussafah" element={<LazyRoute Component={NDTConsultingMussafah} />} />
                  <Route path="/consulting/ndt-consulting-ruwais" element={<LazyRoute Component={NDTConsultingRuwais} />} />
                  <Route path="/consulting/ndt-consulting-sharjah" element={<LazyRoute Component={NDTConsultingSharjah} />} />
                  <Route path="/consulting/ndt-consulting-fujairah" element={<LazyRoute Component={NDTConsultingFujairah} />} />
                  <Route path="/consulting/ndt-consulting-manama" element={<LazyRoute Component={NDTConsultingManama} />} />
                  <Route path="/consulting/ndt-consulting-muscat" element={<LazyRoute Component={NDTConsultingMuscat} />} />
                  <Route path="/consulting/ndt-consulting-sohar" element={<LazyRoute Component={NDTConsultingSohar} />} />
                  <Route path="/consulting/ndt-consulting-duqm" element={<LazyRoute Component={NDTConsultingDuqm} />} />
                  <Route path="/consulting/ndt-consulting-pune" element={<LazyRoute Component={NDTConsultingPune} />} />
                  <Route path="/consulting/ndt-consulting-vadodara" element={<LazyRoute Component={NDTConsultingVadodara} />} />
                  <Route path="/consulting/ndt-consulting-hyderabad" element={<LazyRoute Component={NDTConsultingHyderabad} />} />
                  <Route path="/consulting/ndt-consulting-surat" element={<LazyRoute Component={NDTConsultingSurat} />} />
                  <Route path="/consulting/ndt-consulting-baytown" element={<LazyRoute Component={NDTConsultingBaytown} />} />
                  <Route path="/consulting/ndt-consulting-port-arthur" element={<LazyRoute Component={NDTConsultingPortArthur} />} />
                  <Route path="/consulting/ndt-consulting-balikpapan" element={<LazyRoute Component={NDTConsultingBalikpapan} />} />
                  <Route path="/consulting/ndt-consulting-fort-mcmurray" element={<LazyRoute Component={NDTConsultingFortMcmurray} />} />
                  {/* === /Consulting expansion 2026-05-24 === */}

                  {/* === Consulting day-2 expansion 2026-05-25 === */}
                  <Route path="/consulting/ndt-consulting-galveston" element={<LazyRoute Component={NDTConsultingGalveston} />} />
                  <Route path="/consulting/ndt-consulting-odessa-texas" element={<LazyRoute Component={NDTConsultingOdessaTexas} />} />
                  <Route path="/consulting/ndt-consulting-pasadena-texas" element={<LazyRoute Component={NDTConsultingPasadenaTexas} />} />
                  <Route path="/consulting/ndt-consulting-deer-park" element={<LazyRoute Component={NDTConsultingDeerPark} />} />
                  <Route path="/consulting/ndt-consulting-sugar-land" element={<LazyRoute Component={NDTConsultingSugarLand} />} />
                  <Route path="/consulting/ndt-consulting-khurais" element={<LazyRoute Component={NDTConsultingKhurais} />} />
                  <Route path="/consulting/ndt-consulting-shaybah" element={<LazyRoute Component={NDTConsultingShaybah} />} />
                  <Route path="/consulting/ndt-consulting-al-zour" element={<LazyRoute Component={NDTConsultingAlZour} />} />
                  <Route path="/consulting/ndt-consulting-cilacap" element={<LazyRoute Component={NDTConsultingCilacap} />} />
                  <Route path="/consulting/ndt-consulting-pengerang" element={<LazyRoute Component={NDTConsultingPengerang} />} />
                  <Route path="/consulting/ndt-consulting-bintulu" element={<LazyRoute Component={NDTConsultingBintulu} />} />
                  <Route path="/consulting/ndt-consulting-hamilton-ontario" element={<LazyRoute Component={NDTConsultingHamiltonOntario} />} />
                  <Route path="/consulting/ndt-consulting-sarnia" element={<LazyRoute Component={NDTConsultingSarnia} />} />
                  <Route path="/consulting/ndt-consulting-fort-saskatchewan" element={<LazyRoute Component={NDTConsultingFortSaskatchewan} />} />
                  <Route path="/consulting/ndt-consulting-port-hedland" element={<LazyRoute Component={NDTConsultingPortHedland} />} />
                  {/* Service-line pages */}
                  <Route path="/consulting/rbi-program-design" element={<LazyRoute Component={ConsultingRbiProgramDesign} />} />
                  <Route path="/consulting/fitness-for-service-api-579" element={<LazyRoute Component={ConsultingFitnessForServiceApi579} />} />
                  <Route path="/consulting/api-510-program-audit" element={<LazyRoute Component={ConsultingApi510ProgramAudit} />} />
                  <Route path="/consulting/ndt-technical-procedure-development" element={<LazyRoute Component={ConsultingNdtTechnicalProcedureDevelopment} />} />
                  {/* === /Consulting day-2 expansion 2026-05-25 === */}

                  {/* Resource Pages */}
                  <Route path="/resources" element={<LazyRoute Component={ResourcesDownloads} />} />
                  <Route path="/press" element={<LazyRoute Component={PressMedia} />} />
                  {/* New UT Routes */}
                  <Route path="/ultrasonic-testing-dubai" element={<LazyRoute Component={UTDubai} />} />
                  <Route path="/ultrasonic-testing-saudi-arabia" element={<LazyRoute Component={UTSaudiArabia} />} />
                  <Route path="/ultrasonic-testing-singapore" element={<LazyRoute Component={UTSingapore} />} />
                  <Route path="/ultrasonic-testing-uk" element={<LazyRoute Component={UTUK} />} />
                  <Route path="/ultrasonic-testing-los-angeles" element={<LazyRoute Component={UTLosAngeles} />} />
                  <Route path="/ultrasonic-testing-new-orleans" element={<LazyRoute Component={UTNewOrleans} />} />
                  <Route path="/ultrasonic-testing-chennai" element={<LazyRoute Component={UTChennai} />} />
                  {/* New RT Routes */}
                  <Route path="/radiographic-testing-denver" element={<LazyRoute Component={RTDenver} />} />
                  <Route path="/radiographic-testing-chicago" element={<LazyRoute Component={RTChicago} />} />
                  <Route path="/radiographic-testing-abu-dhabi" element={<LazyRoute Component={RTAbuDhabi} />} />
                  <Route path="/radiographic-testing-bangalore" element={<LazyRoute Component={RTBangalore} />} />
                  <Route path="/radiographic-testing-delhi" element={<LazyRoute Component={RTDelhi} />} />
                  <Route path="/radiographic-testing-singapore" element={<LazyRoute Component={RTSingapore} />} />
                  <Route path="/radiographic-testing-norway" element={<LazyRoute Component={RTNorway} />} />
                  <Route path="/radiographic-testing-calgary" element={<LazyRoute Component={RTCalgary} />} />
                  {/* New MT Routes */}
                  <Route path="/magnetic-particle-testing-los-angeles" element={<LazyRoute Component={MTLosAngeles} />} />
                  <Route path="/magnetic-particle-testing-new-orleans" element={<LazyRoute Component={MTNewOrleans} />} />
                  <Route path="/magnetic-particle-testing-denver" element={<LazyRoute Component={MTDenver} />} />
                  <Route path="/magnetic-particle-testing-chicago" element={<LazyRoute Component={MTChicago} />} />
                  <Route path="/magnetic-particle-testing-qatar" element={<LazyRoute Component={MTQatar} />} />
                  <Route path="/magnetic-particle-testing-kuwait" element={<LazyRoute Component={MTKuwait} />} />
                  <Route path="/magnetic-particle-testing-abu-dhabi" element={<LazyRoute Component={MTAbuDhabi} />} />
                  <Route path="/magnetic-particle-testing-chennai" element={<LazyRoute Component={MTChennai} />} />
                  <Route path="/magnetic-particle-testing-bangalore" element={<LazyRoute Component={MTBangalore} />} />
                  <Route path="/magnetic-particle-testing-delhi" element={<LazyRoute Component={MTDelhi} />} />
                  <Route path="/magnetic-particle-testing-uk" element={<LazyRoute Component={MTUK} />} />
                  <Route path="/magnetic-particle-testing-norway" element={<LazyRoute Component={MTNorway} />} />
                  <Route path="/magnetic-particle-testing-calgary" element={<LazyRoute Component={MTCalgary} />} />
                  {/* New PT Routes */}
                  <Route path="/penetrant-testing-saudi-arabia" element={<LazyRoute Component={PTSaudiArabia} />} />
                  <Route path="/penetrant-testing-qatar" element={<LazyRoute Component={PTQatar} />} />
                  <Route path="/penetrant-testing-kuwait" element={<LazyRoute Component={PTKuwait} />} />
                  <Route path="/penetrant-testing-abu-dhabi" element={<LazyRoute Component={PTAbuDhabi} />} />
                  <Route path="/penetrant-testing-chennai" element={<LazyRoute Component={PTChennai} />} />
                  <Route path="/penetrant-testing-bangalore" element={<LazyRoute Component={PTBangalore} />} />
                  <Route path="/penetrant-testing-delhi" element={<LazyRoute Component={PTDelhi} />} />
                  <Route path="/penetrant-testing-singapore" element={<LazyRoute Component={PTSingapore} />} />
                  <Route path="/penetrant-testing-uk" element={<LazyRoute Component={PTUK} />} />
                  <Route path="/penetrant-testing-norway" element={<LazyRoute Component={PTNorway} />} />
                  <Route path="/penetrant-testing-calgary" element={<LazyRoute Component={PTCalgary} />} />
                  <Route path="/penetrant-testing-denver" element={<LazyRoute Component={PTDenver} />} />
                  <Route path="/penetrant-testing-chicago" element={<LazyRoute Component={PTChicago} />} />
                  {/* New ET Routes */}
                  <Route path="/eddy-current-testing-los-angeles" element={<LazyRoute Component={ETLosAngeles} />} />
                  <Route path="/eddy-current-testing-new-orleans" element={<LazyRoute Component={ETNewOrleans} />} />
                  <Route path="/eddy-current-testing-denver" element={<LazyRoute Component={ETDenver} />} />
                  <Route path="/eddy-current-testing-chicago" element={<LazyRoute Component={ETChicago} />} />
                  <Route path="/eddy-current-testing-saudi-arabia" element={<LazyRoute Component={ETSaudiArabia} />} />
                  <Route path="/eddy-current-testing-qatar" element={<LazyRoute Component={ETQatar} />} />
                  <Route path="/eddy-current-testing-kuwait" element={<LazyRoute Component={ETKuwait} />} />
                  <Route path="/eddy-current-testing-abu-dhabi" element={<LazyRoute Component={ETAbuDhabi} />} />
                  <Route path="/eddy-current-testing-delhi" element={<LazyRoute Component={ETDelhi} />} />
                  <Route path="/eddy-current-testing-uk" element={<LazyRoute Component={ETUK} />} />
                  <Route path="/eddy-current-testing-norway" element={<LazyRoute Component={ETNorway} />} />
                  <Route path="/eddy-current-testing-calgary" element={<LazyRoute Component={ETCalgary} />} />
                  {/* New VT Routes */}
                  <Route path="/visual-testing-los-angeles" element={<LazyRoute Component={VTLosAngeles} />} />
                  <Route path="/visual-testing-new-orleans" element={<LazyRoute Component={VTNewOrleans} />} />
                  <Route path="/visual-testing-denver" element={<LazyRoute Component={VTDenver} />} />
                  <Route path="/visual-testing-chicago" element={<LazyRoute Component={VTChicago} />} />
                  <Route path="/visual-testing-qatar" element={<LazyRoute Component={VTQatar} />} />
                  <Route path="/visual-testing-kuwait" element={<LazyRoute Component={VTKuwait} />} />
                  <Route path="/visual-testing-abu-dhabi" element={<LazyRoute Component={VTAbuDhabi} />} />
                  <Route path="/visual-testing-mumbai" element={<LazyRoute Component={VTMumbai} />} />
                  <Route path="/visual-testing-chennai" element={<LazyRoute Component={VTChennai} />} />
                  <Route path="/visual-testing-bangalore" element={<LazyRoute Component={VTBangalore} />} />
                  <Route path="/visual-testing-delhi" element={<LazyRoute Component={VTDelhi} />} />
                  <Route path="/visual-testing-norway" element={<LazyRoute Component={VTNorway} />} />
                  <Route path="/visual-testing-calgary" element={<LazyRoute Component={VTCalgary} />} />
                  {/* Industry+Service Combo Pages */}
                  <Route path="/oil-gas-ndt-training" element={<LazyRoute Component={OilGasNDTTraining} />} />
                  <Route path="/aerospace-ndt-training" element={<LazyRoute Component={AerospaceNDTTraining} />} />
                  <Route path="/power-generation-ndt-training" element={<LazyRoute Component={PowerGenerationNDTTraining} />} />
                  {/* Digital Twin Location Pages */}
                  <Route path="/digital-twin-houston" element={<LazyRoute Component={DigitalTwinHouston} />} />
                  <Route path="/digital-twin-dubai" element={<LazyRoute Component={DigitalTwinDubai} />} />
                  <Route path="/digital-twin-abu-dhabi" element={<LazyRoute Component={DigitalTwinAbuDhabi} />} />
                  <Route path="/digital-twin-saudi-arabia" element={<LazyRoute Component={DigitalTwinSaudiArabia} />} />
                  <Route path="/digital-twin-calgary" element={<LazyRoute Component={DigitalTwinCalgary} />} />
                  <Route path="/digital-twin-singapore" element={<LazyRoute Component={DigitalTwinSingapore} />} />
                  <Route path="/digital-twin-mumbai" element={<LazyRoute Component={DigitalTwinMumbai} />} />
                  <Route path="/digital-twin-london" element={<LazyRoute Component={DigitalTwinLondon} />} />
                  <Route path="/digital-twin-perth" element={<LazyRoute Component={DigitalTwinPerth} />} />
                  <Route path="/digital-twin-accra" element={<LazyRoute Component={DtScale_accra} />} />
                  <Route path="/digital-twin-gabon" element={<LazyRoute Component={DtScale_gabon} />} />
                  <Route path="/digital-twin-ghana" element={<LazyRoute Component={DtScale_ghana} />} />
                  <Route path="/digital-twin-ivory-coast" element={<LazyRoute Component={DtScale_ivory_coast} />} />
                  <Route path="/digital-twin-mozambique" element={<LazyRoute Component={DtScale_mozambique} />} />
                  <Route path="/digital-twin-nairobi" element={<LazyRoute Component={DtScale_nairobi} />} />
                  <Route path="/digital-twin-senegal" element={<LazyRoute Component={DtScale_senegal} />} />
                  <Route path="/digital-twin-tanzania" element={<LazyRoute Component={DtScale_tanzania} />} />
                  <Route path="/digital-twin-balikpapan" element={<LazyRoute Component={DtScale_balikpapan} />} />
                  <Route path="/digital-twin-bangladesh" element={<LazyRoute Component={DtScale_bangladesh} />} />
                  <Route path="/digital-twin-bintulu" element={<LazyRoute Component={DtScale_bintulu} />} />
                  <Route path="/digital-twin-bontang" element={<LazyRoute Component={DtScale_bontang} />} />
                  <Route path="/digital-twin-cilacap" element={<LazyRoute Component={DtScale_cilacap} />} />
                  <Route path="/digital-twin-jurong-island" element={<LazyRoute Component={DtScale_jurong_island} />} />
                  <Route path="/digital-twin-kemaman" element={<LazyRoute Component={DtScale_kemaman} />} />
                  <Route path="/digital-twin-kerteh" element={<LazyRoute Component={DtScale_kerteh} />} />
                  <Route path="/digital-twin-miri" element={<LazyRoute Component={DtScale_miri} />} />
                  <Route path="/digital-twin-mongolia" element={<LazyRoute Component={DtScale_mongolia} />} />
                  <Route path="/digital-twin-myanmar" element={<LazyRoute Component={DtScale_myanmar} />} />
                  <Route path="/digital-twin-pakistan" element={<LazyRoute Component={DtScale_pakistan} />} />
                  <Route path="/digital-twin-sri-lanka" element={<LazyRoute Component={DtScale_sri_lanka} />} />
                  <Route path="/digital-twin-cyprus" element={<LazyRoute Component={DtScale_cyprus} />} />
                  <Route path="/digital-twin-fawley" element={<LazyRoute Component={DtScale_fawley} />} />
                  <Route path="/digital-twin-grangemouth" element={<LazyRoute Component={DtScale_grangemouth} />} />
                  <Route path="/digital-twin-greece" element={<LazyRoute Component={DtScale_greece} />} />
                  <Route path="/digital-twin-immingham" element={<LazyRoute Component={DtScale_immingham} />} />
                  <Route path="/digital-twin-karsto" element={<LazyRoute Component={DtScale_karsto} />} />
                  <Route path="/digital-twin-mongstad" element={<LazyRoute Component={DtScale_mongstad} />} />
                  <Route path="/digital-twin-stanlow" element={<LazyRoute Component={DtScale_stanlow} />} />
                  <Route path="/digital-twin-teesside" element={<LazyRoute Component={DtScale_teesside} />} />
                  <Route path="/digital-twin-trondheim" element={<LazyRoute Component={DtScale_trondheim} />} />
                  <Route path="/digital-twin-turkey" element={<LazyRoute Component={DtScale_turkey} />} />
                  <Route path="/digital-twin-gujarat" element={<LazyRoute Component={DtScale_gujarat} />} />
                  <Route path="/digital-twin-maharashtra" element={<LazyRoute Component={DtScale_maharashtra} />} />
                  <Route path="/digital-twin-tamil-nadu" element={<LazyRoute Component={DtScale_tamil_nadu} />} />
                  <Route path="/digital-twin-karnataka" element={<LazyRoute Component={DtScale_karnataka} />} />
                  <Route path="/digital-twin-kerala" element={<LazyRoute Component={DtScale_kerala} />} />
                  <Route path="/digital-twin-telangana" element={<LazyRoute Component={DtScale_telangana} />} />
                  <Route path="/digital-twin-andhra-pradesh" element={<LazyRoute Component={DtScale_andhra_pradesh} />} />
                  <Route path="/digital-twin-west-bengal" element={<LazyRoute Component={DtScale_west_bengal} />} />
                  <Route path="/digital-twin-visakhapatnam" element={<LazyRoute Component={DtScale_visakhapatnam} />} />
                  <Route path="/digital-twin-abqaiq" element={<LazyRoute Component={DtScale_abqaiq} />} />
                  <Route path="/digital-twin-al-zour" element={<LazyRoute Component={DtScale_al_zour} />} />
                  <Route path="/digital-twin-duqm" element={<LazyRoute Component={DtScale_duqm} />} />
                  <Route path="/digital-twin-fujairah" element={<LazyRoute Component={DtScale_fujairah} />} />
                  <Route path="/digital-twin-iraq" element={<LazyRoute Component={DtScale_iraq} />} />
                  <Route path="/digital-twin-israel" element={<LazyRoute Component={DtScale_israel} />} />
                  <Route path="/digital-twin-khurais" element={<LazyRoute Component={DtScale_khurais} />} />
                  <Route path="/digital-twin-mesaieed" element={<LazyRoute Component={DtScale_mesaieed} />} />
                  <Route path="/digital-twin-mussafah" element={<LazyRoute Component={DtScale_mussafah} />} />
                  <Route path="/digital-twin-ras-laffan" element={<LazyRoute Component={DtScale_ras_laffan} />} />
                  <Route path="/digital-twin-salalah" element={<LazyRoute Component={DtScale_salalah} />} />
                  <Route path="/digital-twin-shaybah" element={<LazyRoute Component={DtScale_shaybah} />} />
                  <Route path="/digital-twin-tunisia" element={<LazyRoute Component={DtScale_tunisia} />} />
                  <Route path="/digital-twin-alberta" element={<LazyRoute Component={DtScale_alberta} />} />
                  <Route path="/digital-twin-azerbaijan" element={<LazyRoute Component={DtScale_azerbaijan} />} />
                  <Route path="/digital-twin-ecuador" element={<LazyRoute Component={DtScale_ecuador} />} />
                  <Route path="/digital-twin-guyana" element={<LazyRoute Component={DtScale_guyana} />} />
                  <Route path="/digital-twin-kazakhstan" element={<LazyRoute Component={DtScale_kazakhstan} />} />
                  <Route path="/digital-twin-ontario" element={<LazyRoute Component={DtScale_ontario} />} />
                  <Route path="/digital-twin-panama" element={<LazyRoute Component={DtScale_panama} />} />
                  <Route path="/digital-twin-port-kembla" element={<LazyRoute Component={DtScale_port_kembla} />} />
                  <Route path="/digital-twin-suriname" element={<LazyRoute Component={DtScale_suriname} />} />
                  <Route path="/digital-twin-alaska" element={<LazyRoute Component={DtScale_alaska} />} />
                  <Route path="/digital-twin-california" element={<LazyRoute Component={DtScale_california} />} />
                  <Route path="/digital-twin-clairton" element={<LazyRoute Component={DtScale_clairton} />} />
                  <Route path="/digital-twin-conroe" element={<LazyRoute Component={DtScale_conroe} />} />
                  <Route path="/digital-twin-detroit" element={<LazyRoute Component={DtScale_detroit} />} />
                  <Route path="/digital-twin-florida" element={<LazyRoute Component={DtScale_florida} />} />
                  <Route path="/digital-twin-hammond" element={<LazyRoute Component={DtScale_hammond} />} />
                  <Route path="/digital-twin-joliet" element={<LazyRoute Component={DtScale_joliet} />} />
                  <Route path="/digital-twin-long-beach" element={<LazyRoute Component={DtScale_long_beach} />} />
                  <Route path="/digital-twin-martinez" element={<LazyRoute Component={DtScale_martinez} />} />
                  <Route path="/digital-twin-new-york-state" element={<LazyRoute Component={DtScale_new_york_state} />} />
                  <Route path="/digital-twin-ohio" element={<LazyRoute Component={DtScale_ohio} />} />
                  <Route path="/digital-twin-pasadena-texas" element={<LazyRoute Component={DtScale_pasadena_texas} />} />
                  <Route path="/digital-twin-pennsylvania" element={<LazyRoute Component={DtScale_pennsylvania} />} />
                  <Route path="/digital-twin-sugar-land" element={<LazyRoute Component={DtScale_sugar_land} />} />
                  <Route path="/digital-twin-torrance" element={<LazyRoute Component={DtScale_torrance} />} />
                  <Route path="/digital-twin-wilmington-california" element={<LazyRoute Component={DtScale_wilmington_california} />} />
                  <Route path="/digital-twin-baytown" element={<LazyRoute Component={DtScale_baytown} />} />
                  <Route path="/digital-twin-carson" element={<LazyRoute Component={DtScale_carson} />} />
                  <Route path="/digital-twin-colorado" element={<LazyRoute Component={DtScale_colorado} />} />
                  <Route path="/digital-twin-dearborn" element={<LazyRoute Component={DtScale_dearborn} />} />
                  <Route path="/digital-twin-east-chicago" element={<LazyRoute Component={DtScale_east_chicago} />} />
                  <Route path="/digital-twin-freeport-texas" element={<LazyRoute Component={DtScale_freeport_texas} />} />
                  <Route path="/digital-twin-huntsville" element={<LazyRoute Component={DtScale_huntsville} />} />
                  <Route path="/digital-twin-la-porte" element={<LazyRoute Component={DtScale_la_porte} />} />
                  <Route path="/digital-twin-louisiana" element={<LazyRoute Component={DtScale_louisiana} />} />
                  <Route path="/digital-twin-michigan" element={<LazyRoute Component={DtScale_michigan} />} />
                  <Route path="/digital-twin-norfolk" element={<LazyRoute Component={DtScale_norfolk} />} />
                  <Route path="/digital-twin-orange-texas" element={<LazyRoute Component={DtScale_orange_texas} />} />
                  <Route path="/digital-twin-paulsboro" element={<LazyRoute Component={DtScale_paulsboro} />} />
                  <Route path="/digital-twin-phoenix" element={<LazyRoute Component={DtScale_phoenix} />} />
                  <Route path="/digital-twin-texas" element={<LazyRoute Component={DtScale_texas} />} />
                  <Route path="/digital-twin-trainer" element={<LazyRoute Component={DtScale_trainer} />} />
                  <Route path="/digital-twin-benicia" element={<LazyRoute Component={DtScale_benicia} />} />
                  <Route path="/digital-twin-channelview" element={<LazyRoute Component={DtScale_channelview} />} />
                  <Route path="/digital-twin-colorado-springs" element={<LazyRoute Component={DtScale_colorado_springs} />} />
                  <Route path="/digital-twin-deer-park" element={<LazyRoute Component={DtScale_deer_park} />} />
                  <Route path="/digital-twin-el-segundo" element={<LazyRoute Component={DtScale_el_segundo} />} />
                  <Route path="/digital-twin-galveston" element={<LazyRoute Component={DtScale_galveston} />} />
                  <Route path="/digital-twin-illinois" element={<LazyRoute Component={DtScale_illinois} />} />
                  <Route path="/digital-twin-linden-nj" element={<LazyRoute Component={DtScale_linden_nj} />} />
                  <Route path="/digital-twin-marcus-hook" element={<LazyRoute Component={DtScale_marcus_hook} />} />
                  <Route path="/digital-twin-monaca" element={<LazyRoute Component={DtScale_monaca} />} />
                  <Route path="/digital-twin-north-dakota" element={<LazyRoute Component={DtScale_north_dakota} />} />
                  <Route path="/digital-twin-orlando" element={<LazyRoute Component={DtScale_orlando} />} />
                  <Route path="/digital-twin-pearland" element={<LazyRoute Component={DtScale_pearland} />} />
                  <Route path="/digital-twin-richmond-california" element={<LazyRoute Component={DtScale_richmond_california} />} />
                  <Route path="/digital-twin-texas-city" element={<LazyRoute Component={DtScale_texas_city} />} />
                  <Route path="/digital-twin-vernon" element={<LazyRoute Component={DtScale_vernon} />} />
                  <Route path="/digital-twin-map-ta-phut" element={<LazyRoute Component={DtScale_map_ta_phut} />} />
                  <Route path="/digital-twin-rayong" element={<LazyRoute Component={DtScale_rayong} />} />
                  <Route path="/digital-twin-ulsan" element={<LazyRoute Component={DtScale_ulsan} />} />
                  <Route path="/digital-twin-yeosu" element={<LazyRoute Component={DtScale_yeosu} />} />
                  <Route path="/digital-twin-daesan" element={<LazyRoute Component={DtScale_daesan} />} />
                  <Route path="/digital-twin-kawasaki" element={<LazyRoute Component={DtScale_kawasaki} />} />
                  <Route path="/digital-twin-yokkaichi" element={<LazyRoute Component={DtScale_yokkaichi} />} />
                  <Route path="/digital-twin-mailiao" element={<LazyRoute Component={DtScale_mailiao} />} />
                  <Route path="/digital-twin-karachi" element={<LazyRoute Component={DtScale_karachi} />} />
                  <Route path="/digital-twin-colombo" element={<LazyRoute Component={DtScale_colombo} />} />
                  <Route path="/digital-twin-antwerp" element={<LazyRoute Component={DtScale_antwerp} />} />
                  <Route path="/digital-twin-wilhelmshaven" element={<LazyRoute Component={DtScale_wilhelmshaven} />} />
                  <Route path="/digital-twin-ludwigshafen" element={<LazyRoute Component={DtScale_ludwigshafen} />} />
                  <Route path="/digital-twin-leuna" element={<LazyRoute Component={DtScale_leuna} />} />
                  <Route path="/digital-twin-tarragona" element={<LazyRoute Component={DtScale_tarragona} />} />
                  <Route path="/digital-twin-sines" element={<LazyRoute Component={DtScale_sines} />} />
                  <Route path="/digital-twin-porvoo" element={<LazyRoute Component={DtScale_porvoo} />} />
                  <Route path="/digital-twin-gdansk" element={<LazyRoute Component={DtScale_gdansk} />} />
                  <Route path="/digital-twin-schwechat" element={<LazyRoute Component={DtScale_schwechat} />} />
                  <Route path="/digital-twin-le-havre" element={<LazyRoute Component={DtScale_le_havre} />} />
                  <Route path="/digital-twin-jazan" element={<LazyRoute Component={DtScale_jazan} />} />
                  <Route path="/digital-twin-rabigh" element={<LazyRoute Component={DtScale_rabigh} />} />
                  <Route path="/digital-twin-sitra" element={<LazyRoute Component={DtScale_sitra} />} />
                  <Route path="/digital-twin-skikda" element={<LazyRoute Component={DtScale_skikda} />} />
                  <Route path="/digital-twin-arzew" element={<LazyRoute Component={DtScale_arzew} />} />
                  <Route path="/digital-twin-mohammedia" element={<LazyRoute Component={DtScale_mohammedia} />} />
                  <Route path="/digital-twin-mangalore" element={<LazyRoute Component={DtScale_mangalore} />} />
                  <Route path="/digital-twin-paradip" element={<LazyRoute Component={DtScale_paradip} />} />
                  <Route path="/digital-twin-panipat" element={<LazyRoute Component={DtScale_panipat} />} />
                  <Route path="/digital-twin-dahej" element={<LazyRoute Component={DtScale_dahej} />} />
                  <Route path="/digital-twin-cartagena" element={<LazyRoute Component={DtScale_cartagena} />} />
                  <Route path="/digital-twin-talara" element={<LazyRoute Component={DtScale_talara} />} />
                  <Route path="/digital-twin-esmeraldas" element={<LazyRoute Component={DtScale_esmeraldas} />} />
                  <Route path="/digital-twin-tula" element={<LazyRoute Component={DtScale_tula} />} />
                  <Route path="/digital-twin-salina-cruz" element={<LazyRoute Component={DtScale_salina_cruz} />} />
                  <Route path="/digital-twin-mombasa" element={<LazyRoute Component={DtScale_mombasa} />} />
                  <Route path="/digital-twin-pointe-noire" element={<LazyRoute Component={DtScale_pointe_noire} />} />
                  <Route path="/digital-twin-whiting" element={<LazyRoute Component={DtScale_whiting} />} />
                  <Route path="/digital-twin-garyville" element={<LazyRoute Component={DtScale_garyville} />} />
                  <Route path="/digital-twin-toledo-ohio" element={<LazyRoute Component={DtScale_toledo_ohio} />} />
                  <Route path="/digital-twin-adelaide" element={<LazyRoute Component={DigitalTwinAunz_adelaide} />} />
                  <Route path="/digital-twin-geelong" element={<LazyRoute Component={DigitalTwinAunz_geelong} />} />
                  <Route path="/digital-twin-kwinana" element={<LazyRoute Component={DigitalTwinAunz_kwinana} />} />
                  <Route path="/digital-twin-port-hedland" element={<LazyRoute Component={DigitalTwinAunz_port_hedland} />} />
                  <Route path="/digital-twin-mackay" element={<LazyRoute Component={DigitalTwinAunz_mackay} />} />
                  <Route path="/digital-twin-wollongong" element={<LazyRoute Component={DigitalTwinAunz_wollongong} />} />
                  <Route path="/digital-twin-new-plymouth" element={<LazyRoute Component={DigitalTwinAunz_new_plymouth} />} />
                  <Route path="/digital-twin-whangarei" element={<LazyRoute Component={DigitalTwinAunz_whangarei} />} />
                  <Route path="/digital-twin-tauranga" element={<LazyRoute Component={DigitalTwinAunz_tauranga} />} />
                  <Route path="/digital-twin-saint-john" element={<LazyRoute Component={DigitalTwinAunz_saint_john} />} />
                  <Route path="/digital-twin-regina" element={<LazyRoute Component={DigitalTwinAunz_regina} />} />
                  <Route path="/digital-twin-saskatoon" element={<LazyRoute Component={DigitalTwinAunz_saskatoon} />} />
                  <Route path="/digital-twin-nanticoke" element={<LazyRoute Component={DigitalTwinAunz_nanticoke} />} />
                  <Route path="/digital-twin-fort-saskatchewan" element={<LazyRoute Component={DigitalTwinAunz_fort_saskatchewan} />} />
                  <Route path="/digital-twin-hamilton-ontario" element={<LazyRoute Component={DigitalTwinAunz_hamilton_ontario} />} />
                  <Route path="/digital-twin-lloydminster" element={<LazyRoute Component={DigitalTwinAunz_lloydminster} />} />
                  <Route path="/digital-twin-sarnia" element={<LazyRoute Component={DigitalTwinAunz_sarnia} />} />
                  <Route path="/digital-twin-whyalla" element={<LazyRoute Component={DigitalTwinAunz_whyalla} />} />
                  <Route path="/digital-twin-doha" element={<LazyRoute Component={DigitalTwinDoha} />} />
                  <Route path="/digital-twin-kuwait" element={<LazyRoute Component={DigitalTwinKuwait} />} />
                  <Route path="/digital-twin-aberdeen" element={<LazyRoute Component={DigitalTwinAberdeen} />} />
                  <Route path="/digital-twin-oslo" element={<LazyRoute Component={DigitalTwinOslo} />} />
                  <Route path="/digital-twin-rotterdam" element={<LazyRoute Component={DigitalTwinRotterdam} />} />
                  <Route path="/digital-twin-hyderabad" element={<LazyRoute Component={DigitalTwinHyderabad} />} />
                  <Route path="/digital-twin-muscat" element={<LazyRoute Component={DigitalTwinMuscat} />} />
                  <Route path="/digital-twin-kuala-lumpur" element={<LazyRoute Component={DigitalTwinKualaLumpur} />} />
                  <Route path="/digital-twin-lagos" element={<LazyRoute Component={DigitalTwinLagos} />} />
                  <Route path="/digital-twin-new-orleans" element={<LazyRoute Component={DigitalTwinNewOrleans} />} />
                  <Route path="/digital-twin-denver" element={<LazyRoute Component={DigitalTwinDenver} />} />
                  {/* Digital Twin — tier-2 expansion */}
                  <Route path="/digital-twin-manama" element={<LazyRoute Component={DigitalTwinManama} />} />
                  <Route path="/digital-twin-odessa" element={<LazyRoute Component={DigitalTwinOdessa} />} />
                  <Route path="/digital-twin-bergen" element={<LazyRoute Component={DigitalTwinBergen} />} />
                  <Route path="/digital-twin-ras-al-khaimah" element={<LazyRoute Component={DigitalTwinRasAlKhaimah} />} />
                  <Route path="/digital-twin-sohar" element={<LazyRoute Component={DigitalTwinSohar} />} />
                  <Route path="/digital-twin-basrah" element={<LazyRoute Component={DigitalTwinBasrah} />} />
                  <Route path="/digital-twin-port-harcourt" element={<LazyRoute Component={DigitalTwinPortHarcourt} />} />
                  <Route path="/digital-twin-midland" element={<LazyRoute Component={DigitalTwinMidland} />} />
                  <Route path="/digital-twin-anchorage" element={<LazyRoute Component={DigitalTwinAnchorage} />} />
                  <Route path="/digital-twin-bakersfield" element={<LazyRoute Component={DigitalTwinBakersfield} />} />
                  <Route path="/digital-twin-sharjah" element={<LazyRoute Component={DigitalTwinSharjah} />} />
                  <Route path="/digital-twin-melbourne" element={<LazyRoute Component={DigitalTwinMelbourne} />} />
                  <Route path="/digital-twin-jubail" element={<LazyRoute Component={DigitalTwinJubail} />} />
                  <Route path="/digital-twin-yanbu" element={<LazyRoute Component={DigitalTwinYanbu} />} />
                  <Route path="/digital-twin-edmonton" element={<LazyRoute Component={DigitalTwinEdmonton} />} />
                  <Route path="/digital-twin-chennai" element={<LazyRoute Component={DigitalTwinChennai} />} />
                  {/* Digital Twin — tier-3 (US/CA/EU/AU/NZ) */}
                  <Route path="/digital-twin-tulsa" element={<LazyRoute Component={DigitalTwinTulsa} />} />
                  <Route path="/digital-twin-beaumont" element={<LazyRoute Component={DigitalTwinBeaumont} />} />
                  <Route path="/digital-twin-mobile" element={<LazyRoute Component={DigitalTwinMobile} />} />
                  <Route path="/digital-twin-st-louis" element={<LazyRoute Component={DigitalTwinStLouis} />} />
                  <Route path="/digital-twin-cleveland" element={<LazyRoute Component={DigitalTwinCleveland} />} />
                  <Route path="/digital-twin-cincinnati" element={<LazyRoute Component={DigitalTwinCincinnati} />} />
                  <Route path="/digital-twin-nashville" element={<LazyRoute Component={DigitalTwinNashville} />} />
                  <Route path="/digital-twin-louisville" element={<LazyRoute Component={DigitalTwinLouisville} />} />
                  <Route path="/digital-twin-kansas-city" element={<LazyRoute Component={DigitalTwinKansasCity} />} />
                  <Route path="/digital-twin-minneapolis" element={<LazyRoute Component={DigitalTwinMinneapolis} />} />
                  <Route path="/digital-twin-milwaukee" element={<LazyRoute Component={DigitalTwinMilwaukee} />} />
                  <Route path="/digital-twin-charlotte" element={<LazyRoute Component={DigitalTwinCharlotte} />} />
                  <Route path="/digital-twin-toronto" element={<LazyRoute Component={DigitalTwinToronto} />} />
                  <Route path="/digital-twin-vancouver" element={<LazyRoute Component={DigitalTwinVancouver} />} />
                  <Route path="/digital-twin-montreal" element={<LazyRoute Component={DigitalTwinMontreal} />} />
                  <Route path="/digital-twin-fort-mcmurray" element={<LazyRoute Component={DigitalTwinFortMcMurray} />} />
                  <Route path="/digital-twin-halifax" element={<LazyRoute Component={DigitalTwinHalifax} />} />
                  <Route path="/digital-twin-glasgow" element={<LazyRoute Component={DigitalTwinGlasgow} />} />
                  <Route path="/digital-twin-paris" element={<LazyRoute Component={DigitalTwinParis} />} />
                  <Route path="/digital-twin-madrid" element={<LazyRoute Component={DigitalTwinMadrid} />} />
                  <Route path="/digital-twin-genoa" element={<LazyRoute Component={DigitalTwinGenoa} />} />
                  <Route path="/digital-twin-piraeus" element={<LazyRoute Component={DigitalTwinPiraeus} />} />
                  <Route path="/digital-twin-plymouth" element={<LazyRoute Component={DigitalTwinPlymouth} />} />
                  <Route path="/digital-twin-newcastle" element={<LazyRoute Component={DigitalTwinNewcastle} />} />
                  <Route path="/digital-twin-sydney" element={<LazyRoute Component={DigitalTwinSydney} />} />
                  <Route path="/digital-twin-karratha" element={<LazyRoute Component={DigitalTwinKarratha} />} />
                  <Route path="/digital-twin-gladstone" element={<LazyRoute Component={DigitalTwinGladstone} />} />
                  <Route path="/digital-twin-darwin" element={<LazyRoute Component={DigitalTwinDarwin} />} />
                  <Route path="/digital-twin-auckland" element={<LazyRoute Component={DigitalTwinAuckland} />} />
                  <Route path="/digital-twin-wellington" element={<LazyRoute Component={DigitalTwinWellington} />} />
                  <Route path="/digital-twin-christchurch" element={<LazyRoute Component={DigitalTwinChristchurch} />} />
                  {/* Digital Twin — Tier A expansion */}
                  <Route path="/digital-twin-atlanta" element={<LazyRoute Component={DigitalTwinAtlanta} />} />
                  <Route path="/digital-twin-austin" element={<LazyRoute Component={DigitalTwinAustin} />} />
                  <Route path="/digital-twin-bahrain" element={<LazyRoute Component={DigitalTwinBahrainCountry} />} />
                  <Route path="/digital-twin-baton-rouge" element={<LazyRoute Component={DigitalTwinBatonRouge} />} />
                  <Route path="/digital-twin-brazil" element={<LazyRoute Component={DigitalTwinBrazilCountry} />} />
                  <Route path="/digital-twin-corpus-christi" element={<LazyRoute Component={DigitalTwinCorpusChristi} />} />
                  <Route path="/digital-twin-dallas" element={<LazyRoute Component={DigitalTwinDallas} />} />
                  <Route path="/digital-twin-dammam" element={<LazyRoute Component={DigitalTwinDammam} />} />
                  <Route path="/digital-twin-delhi" element={<LazyRoute Component={DigitalTwinDelhi} />} />
                  <Route path="/digital-twin-fort-worth" element={<LazyRoute Component={DigitalTwinFortWorth} />} />
                  <Route path="/digital-twin-india" element={<LazyRoute Component={DigitalTwinIndiaCountry} />} />
                  <Route path="/digital-twin-indonesia" element={<LazyRoute Component={DigitalTwinIndonesiaCountry} />} />
                  <Route path="/digital-twin-jakarta" element={<LazyRoute Component={DigitalTwinJakarta} />} />
                  <Route path="/digital-twin-jamnagar" element={<LazyRoute Component={DigitalTwinJamnagar} />} />
                  <Route path="/digital-twin-kochi" element={<LazyRoute Component={DigitalTwinKochi} />} />
                  <Route path="/digital-twin-kolkata" element={<LazyRoute Component={DigitalTwinKolkata} />} />
                  <Route path="/digital-twin-lake-charles" element={<LazyRoute Component={DigitalTwinLakeCharles} />} />
                  <Route path="/digital-twin-los-angeles" element={<LazyRoute Component={DigitalTwinLosAngeles} />} />
                  <Route path="/digital-twin-malaysia" element={<LazyRoute Component={DigitalTwinMalaysiaCountry} />} />
                  <Route path="/digital-twin-manila" element={<LazyRoute Component={DigitalTwinManila} />} />
                  <Route path="/digital-twin-mexico-city" element={<LazyRoute Component={DigitalTwinMexicoCity} />} />
                  <Route path="/digital-twin-new-york" element={<LazyRoute Component={DigitalTwinNewYork} />} />
                  <Route path="/digital-twin-norway" element={<LazyRoute Component={DigitalTwinNorwayCountry} />} />
                  <Route path="/digital-twin-oklahoma-city" element={<LazyRoute Component={DigitalTwinOklahomaCity} />} />
                  <Route path="/digital-twin-oman" element={<LazyRoute Component={DigitalTwinOmanCountry} />} />
                  <Route path="/digital-twin-philadelphia" element={<LazyRoute Component={DigitalTwinPhiladelphia} />} />
                  <Route path="/digital-twin-pittsburgh" element={<LazyRoute Component={DigitalTwinPittsburgh} />} />
                  <Route path="/digital-twin-port-arthur" element={<LazyRoute Component={DigitalTwinPortArthur} />} />
                  <Route path="/digital-twin-qatar" element={<LazyRoute Component={DigitalTwinQatarCountry} />} />
                  <Route path="/digital-twin-sao-paulo" element={<LazyRoute Component={DigitalTwinSaoPaulo} />} />
                  <Route path="/digital-twin-san-antonio" element={<LazyRoute Component={DigitalTwinSanAntonio} />} />
                  <Route path="/digital-twin-san-francisco" element={<LazyRoute Component={DigitalTwinSanFrancisco} />} />
                  <Route path="/digital-twin-seattle" element={<LazyRoute Component={DigitalTwinSeattle} />} />
                  <Route path="/digital-twin-shanghai" element={<LazyRoute Component={DigitalTwinShanghai} />} />
                  <Route path="/digital-twin-south-korea" element={<LazyRoute Component={DigitalTwinSouthKoreaCountry} />} />
                  <Route path="/digital-twin-stavanger" element={<LazyRoute Component={DigitalTwinStavanger} />} />
                  <Route path="/digital-twin-taipei" element={<LazyRoute Component={DigitalTwinTaipei} />} />
                  <Route path="/digital-twin-thailand" element={<LazyRoute Component={DigitalTwinThailandCountry} />} />
                  <Route path="/digital-twin-trinidad" element={<LazyRoute Component={DigitalTwinTrinidadCountry} />} />
                  <Route path="/digital-twin-uk" element={<LazyRoute Component={DigitalTwinUkCountry} />} />
                  <Route path="/digital-twin-usa" element={<LazyRoute Component={DigitalTwinUsaCountry} />} />
                  <Route path="/digital-twin-vizag" element={<LazyRoute Component={DigitalTwinVizag} />} />
                  <Route path="/digital-twin-japan" element={<LazyRoute Component={DigitalTwinJapanCountry} />} />
                  <Route path="/digital-twin-italy" element={<LazyRoute Component={DigitalTwinItalyCountry} />} />
                  <Route path="/digital-twin-spain" element={<LazyRoute Component={DigitalTwinSpainCountry} />} />
                  <Route path="/digital-twin-germany" element={<LazyRoute Component={DigitalTwinGermanyCountry} />} />
                  <Route path="/digital-twin-france" element={<LazyRoute Component={DigitalTwinFranceCountry} />} />
                  <Route path="/digital-twin-netherlands" element={<LazyRoute Component={DigitalTwinNetherlandsCountry} />} />
                  <Route path="/digital-twin-egypt" element={<LazyRoute Component={DigitalTwinEgyptCountry} />} />
                  <Route path="/digital-twin-nigeria" element={<LazyRoute Component={DigitalTwinNigeriaCountry} />} />
                  {/* Digital Twin — Tier B expansion */}
                  <Route path="/digital-twin-ahmedabad" element={<LazyRoute Component={DigitalTwinAhmedabad} />} />
                  <Route path="/digital-twin-algeria" element={<LazyRoute Component={DigitalTwinAlgeriaCountry} />} />
                  <Route path="/digital-twin-angola" element={<LazyRoute Component={DigitalTwinAngolaCountry} />} />
                  <Route path="/digital-twin-argentina" element={<LazyRoute Component={DigitalTwinArgentinaCountry} />} />
                  <Route path="/digital-twin-australia" element={<LazyRoute Component={DigitalTwinAustraliaCountry} />} />
                  <Route path="/digital-twin-bangalore" element={<LazyRoute Component={DigitalTwinBangalore} />} />
                  <Route path="/digital-twin-bangkok" element={<LazyRoute Component={DigitalTwinBangkok} />} />
                  <Route path="/digital-twin-beijing" element={<LazyRoute Component={DigitalTwinBeijing} />} />
                  <Route path="/digital-twin-belgium" element={<LazyRoute Component={DigitalTwinBelgiumCountry} />} />
                  <Route path="/digital-twin-bogota" element={<LazyRoute Component={DigitalTwinBogota} />} />
                  <Route path="/digital-twin-brisbane" element={<LazyRoute Component={DigitalTwinBrisbane} />} />
                  <Route path="/digital-twin-buenos-aires" element={<LazyRoute Component={DigitalTwinBuenosAires} />} />
                  <Route path="/digital-twin-cape-town" element={<LazyRoute Component={DigitalTwinCapeTown} />} />
                  <Route path="/digital-twin-casablanca" element={<LazyRoute Component={DigitalTwinCasablanca} />} />
                  <Route path="/digital-twin-chicago" element={<LazyRoute Component={DigitalTwinChicago} />} />
                  <Route path="/digital-twin-colombia" element={<LazyRoute Component={DigitalTwinColombiaCountry} />} />
                  <Route path="/digital-twin-ho-chi-minh" element={<LazyRoute Component={DigitalTwinHoChiMinh} />} />
                  <Route path="/digital-twin-hong-kong" element={<LazyRoute Component={DigitalTwinHongKongCountry} />} />
                  <Route path="/digital-twin-johannesburg" element={<LazyRoute Component={DigitalTwinJohannesburg} />} />
                  <Route path="/digital-twin-lima" element={<LazyRoute Component={DigitalTwinLima} />} />
                  <Route path="/digital-twin-new-zealand" element={<LazyRoute Component={DigitalTwinNewZealandCountry} />} />
                  <Route path="/digital-twin-philippines" element={<LazyRoute Component={DigitalTwinPhilippinesCountry} />} />
                  <Route path="/digital-twin-raleigh" element={<LazyRoute Component={DigitalTwinRaleigh} />} />
                  <Route path="/digital-twin-rio-de-janeiro" element={<LazyRoute Component={DigitalTwinRioDeJaneiro} />} />
                  <Route path="/digital-twin-sacramento" element={<LazyRoute Component={DigitalTwinSacramento} />} />
                  <Route path="/digital-twin-santiago" element={<LazyRoute Component={DigitalTwinSantiago} />} />
                  <Route path="/digital-twin-savannah" element={<LazyRoute Component={DigitalTwinSavannah} />} />
                  <Route path="/digital-twin-scotland" element={<LazyRoute Component={DigitalTwinScotlandCountry} />} />
                  <Route path="/digital-twin-shenzhen" element={<LazyRoute Component={DigitalTwinShenzhen} />} />
                  <Route path="/digital-twin-south-africa" element={<LazyRoute Component={DigitalTwinSouthAfricaCountry} />} />
                  <Route path="/digital-twin-vietnam" element={<LazyRoute Component={DigitalTwinVietnamCountry} />} />
                  <Route path="/digital-twin-taiwan" element={<LazyRoute Component={DigitalTwinTaiwanCountry} />} />
                  {/* ERP Location Pages */}
                  <Route path="/ndt-erp-houston" element={<LazyRoute Component={NDTErpHouston} />} />
                  <Route path="/ndt-erp-birmingham" element={<LazyRoute Component={NDTErpBirmingham} />} />
                  <Route path="/ndt-erp-portland" element={<LazyRoute Component={NDTErpPortland} />} />
                  <Route path="/ndt-erp-newark" element={<LazyRoute Component={NDTErpNewark} />} />
                  <Route path="/ndt-erp-billings" element={<LazyRoute Component={NDTErpBillings} />} />
                  <Route path="/ndt-erp-casper" element={<LazyRoute Component={NDTErpCasper} />} />
                  <Route path="/ndt-erp-williston" element={<LazyRoute Component={NDTErpWilliston} />} />
                  <Route path="/ndt-erp-baltimore" element={<LazyRoute Component={NDTErpNa_baltimore} />} />
                  <Route path="/ndt-erp-indianapolis" element={<LazyRoute Component={NDTErpNa_indianapolis} />} />
                  <Route path="/ndt-erp-oak-ridge" element={<LazyRoute Component={NDTErpNa_oak_ridge} />} />
                  <Route path="/ndt-erp-richland" element={<LazyRoute Component={NDTErpNa_richland} />} />
                  <Route path="/ndt-erp-san-diego" element={<LazyRoute Component={NDTErpNa_san_diego} />} />
                  <Route path="/ndt-erp-augusta" element={<LazyRoute Component={NDTErpNa_augusta} />} />
                  <Route path="/ndt-erp-peoria" element={<LazyRoute Component={NDTErpNa_peoria} />} />
                  <Route path="/ndt-erp-memphis" element={<LazyRoute Component={NDTErpNa_memphis} />} />
                  <Route path="/ndt-erp-kitimat" element={<LazyRoute Component={NDTErpNa_kitimat} />} />
                  <Route path="/ndt-erp-kincardine" element={<LazyRoute Component={NDTErpNa_kincardine} />} />
                  <Route path="/ndt-erp-sudbury" element={<LazyRoute Component={NDTErpNa_sudbury} />} />
                  <Route path="/ndt-erp-winnipeg" element={<LazyRoute Component={NDTErpNa_winnipeg} />} />
                  <Route path="/ndt-erp-st-johns" element={<LazyRoute Component={NDTErpNa_st_johns} />} />
                  <Route path="/ndt-erp-monterrey" element={<LazyRoute Component={NDTErpNa_monterrey} />} />
                  <Route path="/ndt-erp-salt-lake-city" element={<LazyRoute Component={NDTErpSaltLakeCity} />} />
                  <Route path="/ndt-erp-freeport" element={<LazyRoute Component={NDTErpFreeport} />} />
                  <Route path="/ndt-erp-gary" element={<LazyRoute Component={NDTErpGary} />} />
                  <Route path="/ndt-erp-tampa" element={<LazyRoute Component={NDTErpTampa} />} />
                  <Route path="/ndt-erp-jacksonville" element={<LazyRoute Component={NDTErpJacksonville} />} />
                  <Route path="/ndt-erp-dubai" element={<LazyRoute Component={NDTErpDubai} />} />
                  <Route path="/ndt-erp-abu-dhabi" element={<LazyRoute Component={NDTErpAbuDhabi} />} />
                  <Route path="/ndt-erp-saudi-arabia" element={<LazyRoute Component={NDTErpSaudiArabia} />} />
                  <Route path="/ndt-erp-calgary" element={<LazyRoute Component={NDTErpCalgary} />} />
                  <Route path="/ndt-erp-singapore" element={<LazyRoute Component={NDTErpSingapore} />} />
                  <Route path="/ndt-erp-mumbai" element={<LazyRoute Component={NDTErpMumbai} />} />
                  <Route path="/ndt-erp-london" element={<LazyRoute Component={NDTErpLondon} />} />
                  <Route path="/ndt-erp-perth" element={<LazyRoute Component={NDTErpPerth} />} />
                  <Route path="/ndt-erp-map-ta-phut" element={<LazyRoute Component={ErpScale_map_ta_phut} />} />
                  <Route path="/ndt-erp-rayong" element={<LazyRoute Component={ErpScale_rayong} />} />
                  <Route path="/ndt-erp-ulsan" element={<LazyRoute Component={ErpScale_ulsan} />} />
                  <Route path="/ndt-erp-yeosu" element={<LazyRoute Component={ErpScale_yeosu} />} />
                  <Route path="/ndt-erp-daesan" element={<LazyRoute Component={ErpScale_daesan} />} />
                  <Route path="/ndt-erp-kawasaki" element={<LazyRoute Component={ErpScale_kawasaki} />} />
                  <Route path="/ndt-erp-yokkaichi" element={<LazyRoute Component={ErpScale_yokkaichi} />} />
                  <Route path="/ndt-erp-mailiao" element={<LazyRoute Component={ErpScale_mailiao} />} />
                  <Route path="/ndt-erp-karachi" element={<LazyRoute Component={ErpScale_karachi} />} />
                  <Route path="/ndt-erp-colombo" element={<LazyRoute Component={ErpScale_colombo} />} />
                  <Route path="/ndt-erp-antwerp" element={<LazyRoute Component={ErpScale_antwerp} />} />
                  <Route path="/ndt-erp-wilhelmshaven" element={<LazyRoute Component={ErpScale_wilhelmshaven} />} />
                  <Route path="/ndt-erp-ludwigshafen" element={<LazyRoute Component={ErpScale_ludwigshafen} />} />
                  <Route path="/ndt-erp-leuna" element={<LazyRoute Component={ErpScale_leuna} />} />
                  <Route path="/ndt-erp-tarragona" element={<LazyRoute Component={ErpScale_tarragona} />} />
                  <Route path="/ndt-erp-sines" element={<LazyRoute Component={ErpScale_sines} />} />
                  <Route path="/ndt-erp-porvoo" element={<LazyRoute Component={ErpScale_porvoo} />} />
                  <Route path="/ndt-erp-gdansk" element={<LazyRoute Component={ErpScale_gdansk} />} />
                  <Route path="/ndt-erp-schwechat" element={<LazyRoute Component={ErpScale_schwechat} />} />
                  <Route path="/ndt-erp-le-havre" element={<LazyRoute Component={ErpScale_le_havre} />} />
                  <Route path="/ndt-erp-jazan" element={<LazyRoute Component={ErpScale_jazan} />} />
                  <Route path="/ndt-erp-rabigh" element={<LazyRoute Component={ErpScale_rabigh} />} />
                  <Route path="/ndt-erp-sitra" element={<LazyRoute Component={ErpScale_sitra} />} />
                  <Route path="/ndt-erp-skikda" element={<LazyRoute Component={ErpScale_skikda} />} />
                  <Route path="/ndt-erp-arzew" element={<LazyRoute Component={ErpScale_arzew} />} />
                  <Route path="/ndt-erp-mohammedia" element={<LazyRoute Component={ErpScale_mohammedia} />} />
                  <Route path="/ndt-erp-mangalore" element={<LazyRoute Component={ErpScale_mangalore} />} />
                  <Route path="/ndt-erp-paradip" element={<LazyRoute Component={ErpScale_paradip} />} />
                  <Route path="/ndt-erp-panipat" element={<LazyRoute Component={ErpScale_panipat} />} />
                  <Route path="/ndt-erp-dahej" element={<LazyRoute Component={ErpScale_dahej} />} />
                  <Route path="/ndt-erp-cartagena" element={<LazyRoute Component={ErpScale_cartagena} />} />
                  <Route path="/ndt-erp-talara" element={<LazyRoute Component={ErpScale_talara} />} />
                  <Route path="/ndt-erp-esmeraldas" element={<LazyRoute Component={ErpScale_esmeraldas} />} />
                  <Route path="/ndt-erp-tula" element={<LazyRoute Component={ErpScale_tula} />} />
                  <Route path="/ndt-erp-salina-cruz" element={<LazyRoute Component={ErpScale_salina_cruz} />} />
                  <Route path="/ndt-erp-mombasa" element={<LazyRoute Component={ErpScale_mombasa} />} />
                  <Route path="/ndt-erp-pointe-noire" element={<LazyRoute Component={ErpScale_pointe_noire} />} />
                  <Route path="/ndt-erp-whiting" element={<LazyRoute Component={ErpScale_whiting} />} />
                  <Route path="/ndt-erp-garyville" element={<LazyRoute Component={ErpScale_garyville} />} />
                  <Route path="/ndt-erp-toledo-ohio" element={<LazyRoute Component={ErpScale_toledo_ohio} />} />
                  <Route path="/ndt-erp-adelaide" element={<LazyRoute Component={NDTErpAunz_adelaide} />} />
                  <Route path="/ndt-erp-geelong" element={<LazyRoute Component={NDTErpAunz_geelong} />} />
                  <Route path="/ndt-erp-kwinana" element={<LazyRoute Component={NDTErpAunz_kwinana} />} />
                  <Route path="/ndt-erp-mackay" element={<LazyRoute Component={NDTErpAunz_mackay} />} />
                  <Route path="/ndt-erp-wollongong" element={<LazyRoute Component={NDTErpAunz_wollongong} />} />
                  <Route path="/ndt-erp-new-plymouth" element={<LazyRoute Component={NDTErpAunz_new_plymouth} />} />
                  <Route path="/ndt-erp-whangarei" element={<LazyRoute Component={NDTErpAunz_whangarei} />} />
                  <Route path="/ndt-erp-tauranga" element={<LazyRoute Component={NDTErpAunz_tauranga} />} />
                  <Route path="/ndt-erp-saint-john" element={<LazyRoute Component={NDTErpAunz_saint_john} />} />
                  <Route path="/ndt-erp-regina" element={<LazyRoute Component={NDTErpAunz_regina} />} />
                  <Route path="/ndt-erp-saskatoon" element={<LazyRoute Component={NDTErpAunz_saskatoon} />} />
                  <Route path="/ndt-erp-nanticoke" element={<LazyRoute Component={NDTErpAunz_nanticoke} />} />
                  <Route path="/ndt-erp-doha" element={<LazyRoute Component={NDTErpDoha} />} />
                  <Route path="/ndt-erp-kuwait" element={<LazyRoute Component={NDTErpKuwait} />} />
                  <Route path="/ndt-erp-muscat" element={<LazyRoute Component={NDTErpMuscat} />} />
                  <Route path="/ndt-erp-hyderabad" element={<LazyRoute Component={NDTErpHyderabad} />} />
                  <Route path="/ndt-erp-chennai" element={<LazyRoute Component={NDTErpChennai} />} />
                  <Route path="/ndt-erp-kuala-lumpur" element={<LazyRoute Component={NDTErpKualaLumpur} />} />
                  <Route path="/ndt-erp-lagos" element={<LazyRoute Component={NDTErpLagos} />} />
                  <Route path="/ndt-erp-new-orleans" element={<LazyRoute Component={NDTErpNewOrleans} />} />
                  <Route path="/ndt-erp-denver" element={<LazyRoute Component={NDTErpDenver} />} />
                  <Route path="/ndt-erp-aberdeen" element={<LazyRoute Component={NDTErpAberdeen} />} />
                  <Route path="/ndt-erp-oslo" element={<LazyRoute Component={NDTErpOslo} />} />
                  {/* ERP — tier-2 expansion */}
                  <Route path="/ndt-erp-manama" element={<LazyRoute Component={NDTErpManama} />} />
                  <Route path="/ndt-erp-odessa" element={<LazyRoute Component={NDTErpOdessa} />} />
                  <Route path="/ndt-erp-bergen" element={<LazyRoute Component={NDTErpBergen} />} />
                  <Route path="/ndt-erp-ras-al-khaimah" element={<LazyRoute Component={NDTErpRasAlKhaimah} />} />
                  <Route path="/ndt-erp-sohar" element={<LazyRoute Component={NDTErpSohar} />} />
                  <Route path="/ndt-erp-basrah" element={<LazyRoute Component={NDTErpBasrah} />} />
                  <Route path="/ndt-erp-port-harcourt" element={<LazyRoute Component={NDTErpPortHarcourt} />} />
                  <Route path="/ndt-erp-midland" element={<LazyRoute Component={NDTErpMidland} />} />
                  <Route path="/ndt-erp-anchorage" element={<LazyRoute Component={NDTErpAnchorage} />} />
                  <Route path="/ndt-erp-bakersfield" element={<LazyRoute Component={NDTErpBakersfield} />} />
                  <Route path="/ndt-erp-sharjah" element={<LazyRoute Component={NDTErpSharjah} />} />
                  <Route path="/ndt-erp-melbourne" element={<LazyRoute Component={NDTErpMelbourne} />} />
                  <Route path="/ndt-erp-jubail" element={<LazyRoute Component={NDTErpJubail} />} />
                  <Route path="/ndt-erp-yanbu" element={<LazyRoute Component={NDTErpYanbu} />} />
                  <Route path="/ndt-erp-edmonton" element={<LazyRoute Component={NDTErpEdmonton} />} />
                  <Route path="/ndt-erp-rotterdam" element={<LazyRoute Component={NDTErpRotterdam} />} />
                  {/* ERP — tier-3 (US/CA/EU/AU/NZ) */}
                  <Route path="/ndt-erp-tulsa" element={<LazyRoute Component={NDTErpTulsa} />} />
                  <Route path="/ndt-erp-beaumont" element={<LazyRoute Component={NDTErpBeaumont} />} />
                  <Route path="/ndt-erp-mobile" element={<LazyRoute Component={NDTErpMobile} />} />
                  <Route path="/ndt-erp-st-louis" element={<LazyRoute Component={NDTErpStLouis} />} />
                  <Route path="/ndt-erp-cleveland" element={<LazyRoute Component={NDTErpCleveland} />} />
                  <Route path="/ndt-erp-cincinnati" element={<LazyRoute Component={NDTErpCincinnati} />} />
                  <Route path="/ndt-erp-nashville" element={<LazyRoute Component={NDTErpNashville} />} />
                  <Route path="/ndt-erp-louisville" element={<LazyRoute Component={NDTErpLouisville} />} />
                  <Route path="/ndt-erp-kansas-city" element={<LazyRoute Component={NDTErpKansasCity} />} />
                  <Route path="/ndt-erp-minneapolis" element={<LazyRoute Component={NDTErpMinneapolis} />} />
                  <Route path="/ndt-erp-milwaukee" element={<LazyRoute Component={NDTErpMilwaukee} />} />
                  <Route path="/ndt-erp-charlotte" element={<LazyRoute Component={NDTErpCharlotte} />} />
                  <Route path="/ndt-erp-toronto" element={<LazyRoute Component={NDTErpToronto} />} />
                  <Route path="/ndt-erp-vancouver" element={<LazyRoute Component={NDTErpVancouver} />} />
                  <Route path="/ndt-erp-montreal" element={<LazyRoute Component={NDTErpMontreal} />} />
                  <Route path="/ndt-erp-fort-mcmurray" element={<LazyRoute Component={NDTErpFortMcMurray} />} />
                  <Route path="/ndt-erp-halifax" element={<LazyRoute Component={NDTErpHalifax} />} />
                  <Route path="/ndt-erp-glasgow" element={<LazyRoute Component={NDTErpGlasgow} />} />
                  <Route path="/ndt-erp-paris" element={<LazyRoute Component={NDTErpParis} />} />
                  <Route path="/ndt-erp-madrid" element={<LazyRoute Component={NDTErpMadrid} />} />
                  <Route path="/ndt-erp-genoa" element={<LazyRoute Component={NDTErpGenoa} />} />
                  <Route path="/ndt-erp-piraeus" element={<LazyRoute Component={NDTErpPiraeus} />} />
                  <Route path="/ndt-erp-plymouth" element={<LazyRoute Component={NDTErpPlymouth} />} />
                  <Route path="/ndt-erp-newcastle" element={<LazyRoute Component={NDTErpNewcastle} />} />
                  <Route path="/ndt-erp-sydney" element={<LazyRoute Component={NDTErpSydney} />} />
                  <Route path="/ndt-erp-karratha" element={<LazyRoute Component={NDTErpKarratha} />} />
                  <Route path="/ndt-erp-gladstone" element={<LazyRoute Component={NDTErpGladstone} />} />
                  <Route path="/ndt-erp-darwin" element={<LazyRoute Component={NDTErpDarwin} />} />
                  <Route path="/ndt-erp-auckland" element={<LazyRoute Component={NDTErpAuckland} />} />
                  <Route path="/ndt-erp-wellington" element={<LazyRoute Component={NDTErpWellington} />} />
                  <Route path="/ndt-erp-christchurch" element={<LazyRoute Component={NDTErpChristchurch} />} />
                  {/* === erp expansion 2026-08-07 === */}
                  <Route path="/ndt-erp-busan" element={<LazyRoute Component={NDTErpBusan} />} />
                  <Route path="/ndt-erp-dalian" element={<LazyRoute Component={NDTErpDalian} />} />
                  <Route path="/ndt-erp-batam" element={<LazyRoute Component={NDTErpBatam} />} />
                  <Route path="/ndt-erp-point-lisas" element={<LazyRoute Component={NDTErpPointLisas} />} />
                  <Route path="/ndt-erp-antofagasta" element={<LazyRoute Component={NDTErpAntofagasta} />} />
                  <Route path="/ndt-erp-nashik" element={<LazyRoute Component={NDTErpNashik} />} />
                  <Route path="/ndt-erp-stavanger" element={<LazyRoute Component={NDTErpStavanger} />} />
                  {/* === ERP Expansion 2026-05-23 routes === */}
                  <Route path="/ndt-erp-baytown" element={<LazyRoute Component={NDTErp_baytown} />} />
                  <Route path="/ndt-erp-pasadena-texas" element={<LazyRoute Component={NDTErp_pasadena_texas} />} />
                  <Route path="/ndt-erp-texas-city" element={<LazyRoute Component={NDTErp_texas_city} />} />
                  <Route path="/ndt-erp-deer-park" element={<LazyRoute Component={NDTErp_deer_park} />} />
                  <Route path="/ndt-erp-la-porte" element={<LazyRoute Component={NDTErp_la_porte} />} />
                  <Route path="/ndt-erp-channelview" element={<LazyRoute Component={NDTErp_channelview} />} />
                  <Route path="/ndt-erp-sugar-land" element={<LazyRoute Component={NDTErp_sugar_land} />} />
                  <Route path="/ndt-erp-pearland" element={<LazyRoute Component={NDTErp_pearland} />} />
                  <Route path="/ndt-erp-conroe" element={<LazyRoute Component={NDTErp_conroe} />} />
                  <Route path="/ndt-erp-galveston" element={<LazyRoute Component={NDTErp_galveston} />} />
                  <Route path="/ndt-erp-port-arthur" element={<LazyRoute Component={NDTErp_port_arthur} />} />
                  <Route path="/ndt-erp-freeport-texas" element={<LazyRoute Component={NDTErp_freeport_texas} />} />
                  <Route path="/ndt-erp-orange-texas" element={<LazyRoute Component={NDTErp_orange_texas} />} />
                  <Route path="/ndt-erp-long-beach" element={<LazyRoute Component={NDTErp_long_beach} />} />
                  <Route path="/ndt-erp-carson" element={<LazyRoute Component={NDTErp_carson} />} />
                  <Route path="/ndt-erp-wilmington-california" element={<LazyRoute Component={NDTErp_wilmington_california} />} />
                  <Route path="/ndt-erp-torrance" element={<LazyRoute Component={NDTErp_torrance} />} />
                  <Route path="/ndt-erp-el-segundo" element={<LazyRoute Component={NDTErp_el_segundo} />} />
                  <Route path="/ndt-erp-vernon" element={<LazyRoute Component={NDTErp_vernon} />} />
                  <Route path="/ndt-erp-richmond-california" element={<LazyRoute Component={NDTErp_richmond_california} />} />
                  <Route path="/ndt-erp-martinez" element={<LazyRoute Component={NDTErp_martinez} />} />
                  <Route path="/ndt-erp-benicia" element={<LazyRoute Component={NDTErp_benicia} />} />
                  <Route path="/ndt-erp-joliet" element={<LazyRoute Component={NDTErp_joliet} />} />
                  <Route path="/ndt-erp-hammond" element={<LazyRoute Component={NDTErp_hammond} />} />
                  <Route path="/ndt-erp-east-chicago" element={<LazyRoute Component={NDTErp_east_chicago} />} />
                  <Route path="/ndt-erp-trainer" element={<LazyRoute Component={NDTErp_trainer} />} />
                  <Route path="/ndt-erp-marcus-hook" element={<LazyRoute Component={NDTErp_marcus_hook} />} />
                  <Route path="/ndt-erp-paulsboro" element={<LazyRoute Component={NDTErp_paulsboro} />} />
                  <Route path="/ndt-erp-linden-nj" element={<LazyRoute Component={NDTErp_linden_nj} />} />
                  <Route path="/ndt-erp-dearborn" element={<LazyRoute Component={NDTErp_dearborn} />} />
                  <Route path="/ndt-erp-monaca" element={<LazyRoute Component={NDTErp_monaca} />} />
                  <Route path="/ndt-erp-clairton" element={<LazyRoute Component={NDTErp_clairton} />} />
                  <Route path="/ndt-erp-jebel-ali" element={<LazyRoute Component={NDTErp_jebel_ali} />} />
                  <Route path="/ndt-erp-mussafah" element={<LazyRoute Component={NDTErp_mussafah} />} />
                  <Route path="/ndt-erp-ruwais" element={<LazyRoute Component={NDTErp_ruwais} />} />
                  <Route path="/ndt-erp-fujairah" element={<LazyRoute Component={NDTErp_fujairah} />} />
                  <Route path="/ndt-erp-khobar" element={<LazyRoute Component={NDTErp_khobar} />} />
                  <Route path="/ndt-erp-ras-tanura" element={<LazyRoute Component={NDTErp_ras_tanura} />} />
                  <Route path="/ndt-erp-khurais" element={<LazyRoute Component={NDTErp_khurais} />} />
                  <Route path="/ndt-erp-shaybah" element={<LazyRoute Component={NDTErp_shaybah} />} />
                  <Route path="/ndt-erp-abqaiq" element={<LazyRoute Component={NDTErp_abqaiq} />} />
                  <Route path="/ndt-erp-riyadh" element={<LazyRoute Component={NDTErp_riyadh} />} />
                  <Route path="/ndt-erp-duqm" element={<LazyRoute Component={NDTErp_duqm} />} />
                  <Route path="/ndt-erp-salalah" element={<LazyRoute Component={NDTErp_salalah} />} />
                  <Route path="/ndt-erp-ras-laffan" element={<LazyRoute Component={NDTErp_ras_laffan} />} />
                  <Route path="/ndt-erp-mesaieed" element={<LazyRoute Component={NDTErp_mesaieed} />} />
                  <Route path="/ndt-erp-al-zour" element={<LazyRoute Component={NDTErp_al_zour} />} />
                  <Route path="/ndt-erp-pune" element={<LazyRoute Component={NDTErp_pune} />} />
                  <Route path="/ndt-erp-vadodara" element={<LazyRoute Component={NDTErp_vadodara} />} />
                  <Route path="/ndt-erp-surat" element={<LazyRoute Component={NDTErp_surat} />} />
                  <Route path="/ndt-erp-visakhapatnam" element={<LazyRoute Component={NDTErp_visakhapatnam} />} />
                  <Route path="/ndt-erp-balikpapan" element={<LazyRoute Component={NDTErp_balikpapan} />} />
                  <Route path="/ndt-erp-cilacap" element={<LazyRoute Component={NDTErp_cilacap} />} />
                  <Route path="/ndt-erp-bontang" element={<LazyRoute Component={NDTErp_bontang} />} />
                  <Route path="/ndt-erp-pengerang" element={<LazyRoute Component={NDTErp_pengerang} />} />
                  <Route path="/ndt-erp-bintulu" element={<LazyRoute Component={NDTErp_bintulu} />} />
                  <Route path="/ndt-erp-kerteh" element={<LazyRoute Component={NDTErp_kerteh} />} />
                  <Route path="/ndt-erp-kemaman" element={<LazyRoute Component={NDTErp_kemaman} />} />
                  <Route path="/ndt-erp-miri" element={<LazyRoute Component={NDTErp_miri} />} />
                  <Route path="/ndt-erp-jurong-island" element={<LazyRoute Component={NDTErp_jurong_island} />} />
                  <Route path="/ndt-erp-port-hedland" element={<LazyRoute Component={NDTErp_port_hedland} />} />
                  <Route path="/ndt-erp-port-kembla" element={<LazyRoute Component={NDTErp_port_kembla} />} />
                  <Route path="/ndt-erp-whyalla" element={<LazyRoute Component={NDTErp_whyalla} />} />
                  <Route path="/ndt-erp-grangemouth" element={<LazyRoute Component={NDTErp_grangemouth} />} />
                  <Route path="/ndt-erp-stanlow" element={<LazyRoute Component={NDTErp_stanlow} />} />
                  <Route path="/ndt-erp-fawley" element={<LazyRoute Component={NDTErp_fawley} />} />
                  <Route path="/ndt-erp-immingham" element={<LazyRoute Component={NDTErp_immingham} />} />
                  <Route path="/ndt-erp-teesside" element={<LazyRoute Component={NDTErp_teesside} />} />
                  <Route path="/ndt-erp-mongstad" element={<LazyRoute Component={NDTErp_mongstad} />} />
                  <Route path="/ndt-erp-karsto" element={<LazyRoute Component={NDTErp_karsto} />} />
                  <Route path="/ndt-erp-trondheim" element={<LazyRoute Component={NDTErp_trondheim} />} />
                  <Route path="/ndt-erp-sarnia" element={<LazyRoute Component={NDTErp_sarnia} />} />
                  <Route path="/ndt-erp-hamilton-ontario" element={<LazyRoute Component={NDTErp_hamilton_ontario} />} />
                  <Route path="/ndt-erp-fort-saskatchewan" element={<LazyRoute Component={NDTErp_fort_saskatchewan} />} />
                  <Route path="/ndt-erp-lloydminster" element={<LazyRoute Component={NDTErp_lloydminster} />} />
                  <Route path="/ndt-erp-texas" element={<LazyRoute Component={NDTErp_texas} />} />
                  <Route path="/ndt-erp-louisiana" element={<LazyRoute Component={NDTErp_louisiana} />} />
                  <Route path="/ndt-erp-california" element={<LazyRoute Component={NDTErp_california} />} />
                  <Route path="/ndt-erp-alaska" element={<LazyRoute Component={NDTErp_alaska} />} />
                  <Route path="/ndt-erp-north-dakota" element={<LazyRoute Component={NDTErp_north_dakota} />} />
                  {/* === ERP state-level expansion 2026-08-11 — 13 zero-presence states === */}
                  <Route path="/ndt-erp-arkansas" element={<LazyRoute Component={NDTErp_arkansas} />} />
                  <Route path="/ndt-erp-delaware" element={<LazyRoute Component={NDTErp_delaware} />} />
                  <Route path="/ndt-erp-hawaii" element={<LazyRoute Component={NDTErp_hawaii} />} />
                  <Route path="/ndt-erp-idaho" element={<LazyRoute Component={NDTErp_idaho} />} />
                  <Route path="/ndt-erp-iowa" element={<LazyRoute Component={NDTErp_iowa} />} />
                  <Route path="/ndt-erp-nebraska" element={<LazyRoute Component={NDTErp_nebraska} />} />
                  <Route path="/ndt-erp-nevada" element={<LazyRoute Component={NDTErp_nevada} />} />
                  <Route path="/ndt-erp-new-hampshire" element={<LazyRoute Component={NDTErp_new_hampshire} />} />
                  <Route path="/ndt-erp-new-mexico" element={<LazyRoute Component={NDTErp_new_mexico} />} />
                  <Route path="/ndt-erp-rhode-island" element={<LazyRoute Component={NDTErp_rhode_island} />} />
                  <Route path="/ndt-erp-south-dakota" element={<LazyRoute Component={NDTErp_south_dakota} />} />
                  <Route path="/ndt-erp-vermont" element={<LazyRoute Component={NDTErp_vermont} />} />
                  <Route path="/ndt-erp-west-virginia" element={<LazyRoute Component={NDTErp_west_virginia} />} />
                  <Route path="/ndt-erp-ohio" element={<LazyRoute Component={NDTErp_ohio} />} />
                  <Route path="/ndt-erp-pennsylvania" element={<LazyRoute Component={NDTErp_pennsylvania} />} />
                  <Route path="/ndt-erp-alberta" element={<LazyRoute Component={NDTErp_alberta} />} />
                  <Route path="/ndt-erp-ontario" element={<LazyRoute Component={NDTErp_ontario} />} />
                  <Route path="/ndt-erp-iraq" element={<LazyRoute Component={NDTErp_iraq} />} />
                  <Route path="/ndt-erp-kazakhstan" element={<LazyRoute Component={NDTErp_kazakhstan} />} />
                  <Route path="/ndt-erp-azerbaijan" element={<LazyRoute Component={NDTErp_azerbaijan} />} />
                  <Route path="/ndt-erp-turkey" element={<LazyRoute Component={NDTErp_turkey} />} />
                  <Route path="/ndt-erp-greece" element={<LazyRoute Component={NDTErp_greece} />} />
                  <Route path="/ndt-erp-cyprus" element={<LazyRoute Component={NDTErp_cyprus} />} />
                  <Route path="/ndt-erp-israel" element={<LazyRoute Component={NDTErp_israel} />} />
                  <Route path="/ndt-erp-tunisia" element={<LazyRoute Component={NDTErp_tunisia} />} />
                  <Route path="/ndt-erp-mozambique" element={<LazyRoute Component={NDTErp_mozambique} />} />
                  <Route path="/ndt-erp-tanzania" element={<LazyRoute Component={NDTErp_tanzania} />} />
                  <Route path="/ndt-erp-ghana" element={<LazyRoute Component={NDTErp_ghana} />} />
                  <Route path="/ndt-erp-gabon" element={<LazyRoute Component={NDTErp_gabon} />} />
                  <Route path="/ndt-erp-senegal" element={<LazyRoute Component={NDTErp_senegal} />} />
                  <Route path="/ndt-erp-ivory-coast" element={<LazyRoute Component={NDTErp_ivory_coast} />} />
                  <Route path="/ndt-erp-suriname" element={<LazyRoute Component={NDTErp_suriname} />} />
                  <Route path="/ndt-erp-guyana" element={<LazyRoute Component={NDTErp_guyana} />} />
                  <Route path="/ndt-erp-panama" element={<LazyRoute Component={NDTErp_panama} />} />
                  <Route path="/ndt-erp-ecuador" element={<LazyRoute Component={NDTErp_ecuador} />} />
                  <Route path="/ndt-erp-bangladesh" element={<LazyRoute Component={NDTErp_bangladesh} />} />
                  <Route path="/ndt-erp-sri-lanka" element={<LazyRoute Component={NDTErp_sri_lanka} />} />
                  <Route path="/ndt-erp-pakistan" element={<LazyRoute Component={NDTErp_pakistan} />} />
                  <Route path="/ndt-erp-myanmar" element={<LazyRoute Component={NDTErp_myanmar} />} />
                  <Route path="/ndt-erp-mongolia" element={<LazyRoute Component={NDTErp_mongolia} />} />
                  {/* === Comparison + Industry + State expansion 2026-05-23 === */}
                  <Route path="/erp/atlantis-erp-vs-sap-ndt-companies" element={<LazyRoute Component={OdooVsSAPNdtCompanies} />} />
                  <Route path="/erp/atlantis-erp-vs-netsuite-ndt-companies" element={<LazyRoute Component={OdooVsNetSuiteNdtCompanies} />} />
                  <Route path="/erp/atlantis-erp-vs-oracle-ndt-companies" element={<LazyRoute Component={OdooVsOracleNdtCompanies} />} />
                  <Route path="/erp/crm-for-pipeline-integrity-services" element={<LazyRoute Component={CrmForPipelineIntegrityServices} />} />
                  <Route path="/erp/cmms-for-aerospace-quality-control" element={<LazyRoute Component={CmmsForAerospaceQualityControl} />} />
                  <Route path="/erp/quality-management-for-welding-fabrication-shops" element={<LazyRoute Component={QualityManagementForWeldingFabricationShops} />} />
                  <Route path="/erp/project-management-for-oilfield-services" element={<LazyRoute Component={ProjectManagementForOilfieldServices} />} />
                  <Route path="/erp/certification-tracking-for-calibration-laboratories" element={<LazyRoute Component={CertificationTrackingForCalibrationLaboratories} />} />
                  <Route path="/erp/inventory-management-for-marine-survey-companies" element={<LazyRoute Component={InventoryManagementForMarineSurveyCompanies} />} />
                  <Route path="/erp/field-service-for-construction-quality-assurance" element={<LazyRoute Component={FieldServiceForConstructionQualityAssurance} />} />
                  <Route path="/erp/audit-management-for-metrology-laboratories" element={<LazyRoute Component={AuditManagementForMetrologyLaboratories} />} />
                  <Route path="/erp/document-control-for-environmental-testing-labs" element={<LazyRoute Component={DocumentControlForEnvironmentalTestingLabs} />} />
                  <Route path="/erp/hr-payroll-for-geotechnical-engineering" element={<LazyRoute Component={HrPayrollForGeotechnicalEngineering} />} />
                  <Route path="/ndt-erp-maharashtra" element={<LazyRoute Component={NDTErp_maharashtra} />} />
                  <Route path="/ndt-erp-gujarat" element={<LazyRoute Component={NDTErp_gujarat} />} />
                  <Route path="/ndt-erp-tamil-nadu" element={<LazyRoute Component={NDTErp_tamil_nadu} />} />
                  <Route path="/ndt-erp-karnataka" element={<LazyRoute Component={NDTErp_karnataka} />} />
                  <Route path="/ndt-erp-telangana" element={<LazyRoute Component={NDTErp_telangana} />} />
                  <Route path="/ndt-erp-andhra-pradesh" element={<LazyRoute Component={NDTErp_andhra_pradesh} />} />
                  <Route path="/ndt-erp-kerala" element={<LazyRoute Component={NDTErp_kerala} />} />
                  <Route path="/ndt-erp-west-bengal" element={<LazyRoute Component={NDTErp_west_bengal} />} />
                  <Route path="/ndt-erp-new-york-state" element={<LazyRoute Component={NDTErp_new_york_state} />} />
                  <Route path="/ndt-erp-florida" element={<LazyRoute Component={NDTErp_florida} />} />
                  <Route path="/ndt-erp-illinois" element={<LazyRoute Component={NDTErp_illinois} />} />
                  <Route path="/ndt-erp-michigan" element={<LazyRoute Component={NDTErp_michigan} />} />
                  <Route path="/ndt-erp-colorado" element={<LazyRoute Component={NDTErp_colorado} />} />
                  {/* === END Comparison + Industry + State expansion 2026-05-23 === */}
                  {/* === ERP day-1 expansion 2026-05-24 === */}
                  <Route path="/erp/crm-for-marine-survey-companies" element={<LazyRoute Component={CrmForMarineSurveyCompanies} />} />
                  <Route path="/erp/crm-for-calibration-laboratories" element={<LazyRoute Component={CrmForCalibrationLaboratories} />} />
                  <Route path="/erp/crm-for-aerospace-quality-control" element={<LazyRoute Component={CrmForAerospaceQualityControl} />} />
                  <Route path="/erp/crm-for-environmental-testing-labs" element={<LazyRoute Component={CrmForEnvironmentalTestingLabs} />} />
                  <Route path="/erp/cmms-for-pipeline-integrity-services" element={<LazyRoute Component={CmmsForPipelineIntegrityServices} />} />
                  <Route path="/erp/cmms-for-welding-fabrication-shops" element={<LazyRoute Component={CmmsForWeldingFabricationShops} />} />
                  <Route path="/erp/cmms-for-oilfield-services" element={<LazyRoute Component={CmmsForOilfieldServices} />} />
                  <Route path="/erp/cmms-for-metrology-laboratories" element={<LazyRoute Component={CmmsForMetrologyLaboratories} />} />
                  <Route path="/erp/inventory-management-for-pipeline-integrity-services" element={<LazyRoute Component={InventoryManagementForPipelineIntegrityServices} />} />
                  <Route path="/erp/inventory-management-for-welding-fabrication-shops" element={<LazyRoute Component={InventoryManagementForWeldingFabricationShops} />} />
                  <Route path="/erp/inventory-management-for-environmental-testing-labs" element={<LazyRoute Component={InventoryManagementForEnvironmentalTestingLabs} />} />
                  <Route path="/erp/project-management-for-aerospace-quality-control" element={<LazyRoute Component={ProjectManagementForAerospaceQualityControl} />} />
                  <Route path="/erp/project-management-for-calibration-laboratories" element={<LazyRoute Component={ProjectManagementForCalibrationLaboratories} />} />
                  <Route path="/erp/project-management-for-marine-survey-companies" element={<LazyRoute Component={ProjectManagementForMarineSurveyCompanies} />} />
                  <Route path="/erp/quality-management-for-pipeline-integrity-services" element={<LazyRoute Component={QualityManagementForPipelineIntegrityServices} />} />
                  <Route path="/erp/quality-management-for-calibration-laboratories" element={<LazyRoute Component={QualityManagementForCalibrationLaboratories} />} />
                  <Route path="/erp/quality-management-for-aerospace-quality-control" element={<LazyRoute Component={QualityManagementForAerospaceQualityControl} />} />
                  <Route path="/erp/quality-management-for-marine-survey-companies" element={<LazyRoute Component={QualityManagementForMarineSurveyCompanies} />} />
                  <Route path="/erp/document-control-for-pipeline-integrity-services" element={<LazyRoute Component={DocumentControlForPipelineIntegrityServices} />} />
                  <Route path="/erp/document-control-for-calibration-laboratories" element={<LazyRoute Component={DocumentControlForCalibrationLaboratories} />} />
                  <Route path="/erp/document-control-for-aerospace-quality-control" element={<LazyRoute Component={DocumentControlForAerospaceQualityControl} />} />
                  <Route path="/erp/audit-management-for-pipeline-integrity-services" element={<LazyRoute Component={AuditManagementForPipelineIntegrityServices} />} />
                  <Route path="/erp/audit-management-for-calibration-laboratories" element={<LazyRoute Component={AuditManagementForCalibrationLaboratories} />} />
                  <Route path="/erp/certification-tracking-for-pipeline-integrity-services" element={<LazyRoute Component={CertificationTrackingForPipelineIntegrityServices} />} />
                  <Route path="/erp/certification-tracking-for-welding-fabrication-shops" element={<LazyRoute Component={CertificationTrackingForWeldingFabricationShops} />} />
                  <Route path="/erp/certification-tracking-for-aerospace-quality-control" element={<LazyRoute Component={CertificationTrackingForAerospaceQualityControl} />} />
                  <Route path="/erp/hr-payroll-for-pipeline-integrity-services" element={<LazyRoute Component={HrPayrollForPipelineIntegrityServices} />} />
                  <Route path="/erp/hr-payroll-for-welding-fabrication-shops" element={<LazyRoute Component={HrPayrollForWeldingFabricationShops} />} />
                  <Route path="/erp/field-service-for-pipeline-integrity-services" element={<LazyRoute Component={FieldServiceForPipelineIntegrityServices} />} />
                  <Route path="/erp/helpdesk-for-ndt-inspection-companies" element={<LazyRoute Component={HelpdeskForNdtInspectionCompanies} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-hyderabad" element={<LazyRoute Component={ErpCrmNdtHyderabad} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-chennai" element={<LazyRoute Component={ErpCrmNdtChennai} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-delhi" element={<LazyRoute Component={ErpCrmNdtDelhi} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-riyadh" element={<LazyRoute Component={ErpCrmNdtRiyadh} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-hyderabad" element={<LazyRoute Component={ErpCmmsNdtHyderabad} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-chennai" element={<LazyRoute Component={ErpCmmsNdtChennai} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-delhi" element={<LazyRoute Component={ErpCmmsNdtDelhi} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-riyadh" element={<LazyRoute Component={ErpCmmsNdtRiyadh} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-hyderabad" element={<LazyRoute Component={ErpInventoryNdtHyderabad} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-chennai" element={<LazyRoute Component={ErpInventoryNdtChennai} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-delhi" element={<LazyRoute Component={ErpInventoryNdtDelhi} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-riyadh" element={<LazyRoute Component={ErpInventoryNdtRiyadh} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-hyderabad" element={<LazyRoute Component={ErpAccountingNdtHyderabad} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-chennai" element={<LazyRoute Component={ErpAccountingNdtChennai} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-delhi" element={<LazyRoute Component={ErpAccountingNdtDelhi} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-riyadh" element={<LazyRoute Component={ErpAccountingNdtRiyadh} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-hyderabad" element={<LazyRoute Component={ErpProjectMgmtNdtHyderabad} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-chennai" element={<LazyRoute Component={ErpProjectMgmtNdtChennai} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-delhi" element={<LazyRoute Component={ErpProjectMgmtNdtDelhi} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-riyadh" element={<LazyRoute Component={ErpProjectMgmtNdtRiyadh} />} />
                  {/* === END ERP day-1 expansion 2026-05-24 === */}
                  {/* === ERP day-2 expansion 2026-05-25 === */}
                  {/* CRM × 5 countries */}
                  <Route path="/erp/crm-erp-for-saudi-arabia" element={<LazyRoute Component={CrmErpForSaudiArabia} />} />
                  <Route path="/erp/crm-erp-for-uae" element={<LazyRoute Component={CrmErpForUae} />} />
                  <Route path="/erp/crm-erp-for-india" element={<LazyRoute Component={CrmErpForIndia} />} />
                  <Route path="/erp/crm-erp-for-malaysia" element={<LazyRoute Component={CrmErpForMalaysia} />} />
                  <Route path="/erp/crm-erp-for-singapore" element={<LazyRoute Component={CrmErpForSingapore} />} />
                  {/* CMMS × 5 countries */}
                  <Route path="/erp/cmms-for-saudi-arabia" element={<LazyRoute Component={CmmsForSaudiArabia} />} />
                  <Route path="/erp/cmms-for-uae" element={<LazyRoute Component={CmmsForUae} />} />
                  <Route path="/erp/cmms-for-india" element={<LazyRoute Component={CmmsForIndia} />} />
                  <Route path="/erp/cmms-for-malaysia" element={<LazyRoute Component={CmmsForMalaysia} />} />
                  <Route path="/erp/cmms-for-singapore" element={<LazyRoute Component={CmmsForSingapore} />} />
                  {/* Inventory Management × 5 countries */}
                  <Route path="/erp/inventory-management-erp-for-saudi-arabia" element={<LazyRoute Component={InventoryManagementErpForSaudiArabia} />} />
                  <Route path="/erp/inventory-management-erp-for-uae" element={<LazyRoute Component={InventoryManagementErpForUae} />} />
                  <Route path="/erp/inventory-management-erp-for-india" element={<LazyRoute Component={InventoryManagementErpForIndia} />} />
                  <Route path="/erp/inventory-management-erp-for-malaysia" element={<LazyRoute Component={InventoryManagementErpForMalaysia} />} />
                  <Route path="/erp/inventory-management-erp-for-singapore" element={<LazyRoute Component={InventoryManagementErpForSingapore} />} />
                  {/* Project Management × 5 countries */}
                  <Route path="/erp/project-management-erp-for-saudi-arabia" element={<LazyRoute Component={ProjectManagementErpForSaudiArabia} />} />
                  <Route path="/erp/project-management-erp-for-uae" element={<LazyRoute Component={ProjectManagementErpForUae} />} />
                  <Route path="/erp/project-management-erp-for-india" element={<LazyRoute Component={ProjectManagementErpForIndia} />} />
                  <Route path="/erp/project-management-erp-for-malaysia" element={<LazyRoute Component={ProjectManagementErpForMalaysia} />} />
                  <Route path="/erp/project-management-erp-for-singapore" element={<LazyRoute Component={ProjectManagementErpForSingapore} />} />
                  {/* Accounting × 5 countries */}
                  <Route path="/erp/accounting-erp-for-saudi-arabia" element={<LazyRoute Component={AccountingErpForSaudiArabia} />} />
                  <Route path="/erp/accounting-erp-for-uae" element={<LazyRoute Component={AccountingErpForUae} />} />
                  <Route path="/erp/accounting-erp-for-india" element={<LazyRoute Component={AccountingErpForIndia} />} />
                  <Route path="/erp/accounting-erp-for-malaysia" element={<LazyRoute Component={AccountingErpForMalaysia} />} />
                  <Route path="/erp/accounting-erp-for-singapore" element={<LazyRoute Component={AccountingErpForSingapore} />} />
                  {/* 15 blog posts */}
                  <Route path="/blog/affordable-crm-for-ndt-inspection-companies-2026" element={<LazyRoute Component={BlogAffordableCRMForNDT} />} />
                  <Route path="/blog/affordable-cmms-for-small-business-inspection-2026" element={<LazyRoute Component={BlogAffordableCMMSForSmallBusiness} />} />
                  <Route path="/blog/affordable-erp-for-fabrication-shops-2026" element={<LazyRoute Component={BlogAffordableERPFabrication} />} />
                  <Route path="/blog/affordable-erp-for-calibration-laboratories-2026" element={<LazyRoute Component={BlogAffordableERPCalibration} />} />
                  <Route path="/blog/affordable-erp-for-pipeline-companies-2026" element={<LazyRoute Component={BlogAffordableERPPipeline} />} />
                  <Route path="/blog/affordable-erp-for-oilfield-services-2026" element={<LazyRoute Component={BlogAffordableERPOilfield} />} />
                  <Route path="/blog/affordable-erp-for-marine-survey-2026" element={<LazyRoute Component={BlogAffordableERPMarine} />} />
                  <Route path="/blog/affordable-erp-for-environmental-testing-labs-2026" element={<LazyRoute Component={BlogAffordableERPEnvLab} />} />
                  <Route path="/blog/affordable-erp-for-metrology-laboratories-2026" element={<LazyRoute Component={BlogAffordableERPMetrology} />} />
                  <Route path="/blog/affordable-erp-for-aerospace-quality-control-2026" element={<LazyRoute Component={BlogAffordableERPAerospace} />} />
                  <Route path="/blog/cheapest-cmms-software-2026" element={<LazyRoute Component={BlogCheapestCMMS} />} />
                  <Route path="/blog/cheapest-crm-for-engineering-services" element={<LazyRoute Component={BlogCheapestCRMEngineering} />} />
                  <Route path="/blog/best-affordable-erp-software-comparison-2026" element={<LazyRoute Component={BlogBestAffordableERPComparison} />} />
                  <Route path="/blog/odoo-erp-pricing-explained-2026" element={<LazyRoute Component={BlogOdooERPPricing} />} />
                  <Route path="/blog/atlantis-vs-zoho-vs-monday-erp-comparison" element={<LazyRoute Component={BlogAtlantisVsZohoVsMonday} />} />
                  {/* === END ERP day-2 expansion 2026-05-25 === */}
                  {/* === Day-3 Phase 3 expansion 2026-06-13 === */}
                  <Route path="/erp/ai-marketing-for-ndt-companies" element={<LazyRoute Component={AiMarketingForNdtCompanies} />} />
                  <Route path="/erp/inspection-procedures-management-software" element={<LazyRoute Component={InspectionProceduresManagementSoftware} />} />
                  <Route path="/erp/ndt-certificates-management-software" element={<LazyRoute Component={NdtCertificatesManagementSoftware} />} />
                  <Route path="/erp/elearning-platform-for-ndt-training" element={<LazyRoute Component={ElearningPlatformForNdtTraining} />} />
                  <Route path="/erp/surveys-software-for-ndt-companies" element={<LazyRoute Component={SurveysSoftwareForNdtCompanies} />} />
                  <Route path="/erp/dashboards-and-kpis-for-ndt-companies" element={<LazyRoute Component={DashboardsAndKpisForNdtCompanies} />} />
                  <Route path="/erp/construction-erp-singapore" element={<LazyRoute Component={ConstructionErpSingapore} />} />
                  <Route path="/erp/oil-gas-erp-malaysia" element={<LazyRoute Component={OilGasErpMalaysia} />} />
                  <Route path="/erp/coating-industry-erp" element={<LazyRoute Component={CoatingIndustryErp} />} />
                  <Route path="/erp/work-order-management-singapore" element={<LazyRoute Component={WorkOrderManagementSingapore} />} />
                  <Route path="/consulting/asnt-level-iii-consulting-services" element={<LazyRoute Component={AsntLevelIiiConsultingServices} />} />
                  <Route path="/consulting/api-653-tank-inspector-services" element={<LazyRoute Component={Api653TankInspectorServices} />} />
                  <Route path="/consulting/api-570-piping-inspector-services" element={<LazyRoute Component={Api570PipingInspectorServices} />} />
                  <Route path="/consulting/api-510-pressure-vessel-inspector-services" element={<LazyRoute Component={Api510PressureVesselInspectorServices} />} />
                  {/* === END Day-3 Phase 3 expansion 2026-06-13 === */}
                  <Route path="/erp/crm-for-ndt-companies" element={<LazyRoute Component={CrmForNdtCompanies} />} />
                  <Route path="/erp/email-marketing-software-for-ndt" element={<LazyRoute Component={EmailMarketingSoftwareForNdt} />} />
                  <Route path="/erp/marketing-automation-for-ndt-companies" element={<LazyRoute Component={MarketingAutomationForNdtCompanies} />} />
                  <Route path="/erp/sales-management-for-inspection-companies" element={<LazyRoute Component={SalesManagementForInspectionCompanies} />} />
                  <Route path="/erp/inventory-management-for-ndt-companies" element={<LazyRoute Component={InventoryManagementForNdtCompanies} />} />
                  <Route path="/erp/accounting-software-for-ndt-companies" element={<LazyRoute Component={AccountingSoftwareForNdtCompanies} />} />
                  <Route path="/erp/invoicing-software-for-ndt-companies" element={<LazyRoute Component={InvoicingSoftwareForNdtCompanies} />} />
                  <Route path="/erp/project-management-for-ndt-companies" element={<LazyRoute Component={ProjectManagementForNdtCompanies} />} />
                  <Route path="/erp/manufacturing-erp-for-fabrication-shops" element={<LazyRoute Component={ManufacturingErpForFabricationShops} />} />
                  <Route path="/erp/cmms-for-inspection-companies" element={<LazyRoute Component={CmmsForInspectionCompanies} />} />
                  <Route path="/erp/maintenance-management-for-ndt" element={<LazyRoute Component={MaintenanceManagementForNdt} />} />
                  <Route path="/erp/quality-management-for-ndt-companies" element={<LazyRoute Component={QualityManagementForNdtCompanies} />} />
                  <Route path="/erp/document-control-for-ndt-companies" element={<LazyRoute Component={DocumentControlForNdtCompanies} />} />
                  <Route path="/erp/procurement-for-ndt-companies" element={<LazyRoute Component={ProcurementForNdtCompanies} />} />
                  <Route path="/erp/hr-payroll-for-ndt-companies" element={<LazyRoute Component={HrPayrollForNdtCompanies} />} />
                  <Route path="/erp/timesheet-software-for-ndt-companies" element={<LazyRoute Component={TimesheetSoftwareForNdtCompanies} />} />
                  <Route path="/erp/expense-tracking-for-ndt-companies" element={<LazyRoute Component={ExpenseTrackingForNdtCompanies} />} />
                  <Route path="/erp/helpdesk-for-ndt-companies" element={<LazyRoute Component={HelpdeskForNdtCompanies} />} />
                  <Route path="/erp/ecommerce-for-ndt-companies" element={<LazyRoute Component={EcommerceForNdtCompanies} />} />
                  <Route path="/erp/pos-for-ndt-companies" element={<LazyRoute Component={PosForNdtCompanies} />} />
                  <Route path="/erp/field-service-management-for-ndt" element={<LazyRoute Component={FieldServiceManagementForNdt} />} />
                  <Route path="/erp/subscription-management-for-ndt" element={<LazyRoute Component={SubscriptionManagementForNdt} />} />
                  <Route path="/erp/no-code-customization-for-ndt" element={<LazyRoute Component={NoCodeCustomizationOdooStudioForNdt} />} />
                  <Route path="/erp/approvals-workflows-for-ndt-companies" element={<LazyRoute Component={ApprovalsWorkflowsForNdtCompanies} />} />
                  <Route path="/erp/events-management-for-ndt-conferences" element={<LazyRoute Component={EventsManagementForNdtConferences} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_crm_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_crm_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpTriple_crm_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_crm_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-london" element={<LazyRoute Component={ErpTriple_crm_ndt_inspection_companies_london} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_crm_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpTriple_crm_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-perth" element={<LazyRoute Component={ErpTriple_crm_ndt_inspection_companies_perth} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-doha" element={<LazyRoute Component={ErpTriple_crm_ndt_inspection_companies_doha} />} />
                  <Route path="/erp/crm-ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpTriple_crm_ndt_inspection_companies_kuala_lumpur} />} />
                  <Route path="/erp/email-marketing-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_email_marketing_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/email-marketing-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_email_marketing_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/email-marketing-ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpTriple_email_marketing_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp/email-marketing-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_email_marketing_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/email-marketing-ndt-inspection-companies-london" element={<LazyRoute Component={ErpTriple_email_marketing_ndt_inspection_companies_london} />} />
                  <Route path="/erp/email-marketing-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_email_marketing_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/email-marketing-ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpTriple_email_marketing_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp/email-marketing-ndt-inspection-companies-perth" element={<LazyRoute Component={ErpTriple_email_marketing_ndt_inspection_companies_perth} />} />
                  <Route path="/erp/email-marketing-ndt-inspection-companies-doha" element={<LazyRoute Component={ErpTriple_email_marketing_ndt_inspection_companies_doha} />} />
                  <Route path="/erp/email-marketing-ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpTriple_email_marketing_ndt_inspection_companies_kuala_lumpur} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_inventory_management_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_inventory_management_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpTriple_inventory_management_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_inventory_management_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-london" element={<LazyRoute Component={ErpTriple_inventory_management_ndt_inspection_companies_london} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_inventory_management_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpTriple_inventory_management_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-perth" element={<LazyRoute Component={ErpTriple_inventory_management_ndt_inspection_companies_perth} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-doha" element={<LazyRoute Component={ErpTriple_inventory_management_ndt_inspection_companies_doha} />} />
                  <Route path="/erp/inventory-management-ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpTriple_inventory_management_ndt_inspection_companies_kuala_lumpur} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_accounting_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_accounting_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpTriple_accounting_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_accounting_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-london" element={<LazyRoute Component={ErpTriple_accounting_ndt_inspection_companies_london} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_accounting_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpTriple_accounting_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-perth" element={<LazyRoute Component={ErpTriple_accounting_ndt_inspection_companies_perth} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-doha" element={<LazyRoute Component={ErpTriple_accounting_ndt_inspection_companies_doha} />} />
                  <Route path="/erp/accounting-ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpTriple_accounting_ndt_inspection_companies_kuala_lumpur} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_project_management_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_project_management_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpTriple_project_management_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_project_management_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-london" element={<LazyRoute Component={ErpTriple_project_management_ndt_inspection_companies_london} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_project_management_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpTriple_project_management_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-perth" element={<LazyRoute Component={ErpTriple_project_management_ndt_inspection_companies_perth} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-doha" element={<LazyRoute Component={ErpTriple_project_management_ndt_inspection_companies_doha} />} />
                  <Route path="/erp/project-management-ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpTriple_project_management_ndt_inspection_companies_kuala_lumpur} />} />
                  <Route path="/erp/manufacturing-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_manufacturing_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/manufacturing-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_manufacturing_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/manufacturing-ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpTriple_manufacturing_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp/manufacturing-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_manufacturing_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/manufacturing-ndt-inspection-companies-london" element={<LazyRoute Component={ErpTriple_manufacturing_ndt_inspection_companies_london} />} />
                  <Route path="/erp/manufacturing-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_manufacturing_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/manufacturing-ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpTriple_manufacturing_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp/manufacturing-ndt-inspection-companies-perth" element={<LazyRoute Component={ErpTriple_manufacturing_ndt_inspection_companies_perth} />} />
                  <Route path="/erp/manufacturing-ndt-inspection-companies-doha" element={<LazyRoute Component={ErpTriple_manufacturing_ndt_inspection_companies_doha} />} />
                  <Route path="/erp/manufacturing-ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpTriple_manufacturing_ndt_inspection_companies_kuala_lumpur} />} />
                  <Route path="/erp/helpdesk-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_helpdesk_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/helpdesk-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_helpdesk_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/helpdesk-ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpTriple_helpdesk_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp/helpdesk-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_helpdesk_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/helpdesk-ndt-inspection-companies-london" element={<LazyRoute Component={ErpTriple_helpdesk_ndt_inspection_companies_london} />} />
                  <Route path="/erp/helpdesk-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_helpdesk_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/helpdesk-ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpTriple_helpdesk_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp/helpdesk-ndt-inspection-companies-perth" element={<LazyRoute Component={ErpTriple_helpdesk_ndt_inspection_companies_perth} />} />
                  <Route path="/erp/helpdesk-ndt-inspection-companies-doha" element={<LazyRoute Component={ErpTriple_helpdesk_ndt_inspection_companies_doha} />} />
                  <Route path="/erp/helpdesk-ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpTriple_helpdesk_ndt_inspection_companies_kuala_lumpur} />} />
                  <Route path="/erp/field-service-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_field_service_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/field-service-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_field_service_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/field-service-ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpTriple_field_service_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp/field-service-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_field_service_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/field-service-ndt-inspection-companies-london" element={<LazyRoute Component={ErpTriple_field_service_ndt_inspection_companies_london} />} />
                  <Route path="/erp/field-service-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_field_service_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/field-service-ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpTriple_field_service_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp/field-service-ndt-inspection-companies-perth" element={<LazyRoute Component={ErpTriple_field_service_ndt_inspection_companies_perth} />} />
                  <Route path="/erp/field-service-ndt-inspection-companies-doha" element={<LazyRoute Component={ErpTriple_field_service_ndt_inspection_companies_doha} />} />
                  <Route path="/erp/field-service-ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpTriple_field_service_ndt_inspection_companies_kuala_lumpur} />} />
                  <Route path="/erp/hr-payroll-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_hr_payroll_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/hr-payroll-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_hr_payroll_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/hr-payroll-ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpTriple_hr_payroll_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp/hr-payroll-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_hr_payroll_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/hr-payroll-ndt-inspection-companies-london" element={<LazyRoute Component={ErpTriple_hr_payroll_ndt_inspection_companies_london} />} />
                  <Route path="/erp/hr-payroll-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_hr_payroll_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/hr-payroll-ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpTriple_hr_payroll_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp/hr-payroll-ndt-inspection-companies-perth" element={<LazyRoute Component={ErpTriple_hr_payroll_ndt_inspection_companies_perth} />} />
                  <Route path="/erp/hr-payroll-ndt-inspection-companies-doha" element={<LazyRoute Component={ErpTriple_hr_payroll_ndt_inspection_companies_doha} />} />
                  <Route path="/erp/hr-payroll-ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpTriple_hr_payroll_ndt_inspection_companies_kuala_lumpur} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-houston" element={<LazyRoute Component={ErpTriple_cmms_ndt_inspection_companies_houston} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-dubai" element={<LazyRoute Component={ErpTriple_cmms_ndt_inspection_companies_dubai} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-abu-dhabi" element={<LazyRoute Component={ErpTriple_cmms_ndt_inspection_companies_abu_dhabi} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-mumbai" element={<LazyRoute Component={ErpTriple_cmms_ndt_inspection_companies_mumbai} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-london" element={<LazyRoute Component={ErpTriple_cmms_ndt_inspection_companies_london} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-singapore" element={<LazyRoute Component={ErpTriple_cmms_ndt_inspection_companies_singapore} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-calgary" element={<LazyRoute Component={ErpTriple_cmms_ndt_inspection_companies_calgary} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-perth" element={<LazyRoute Component={ErpTriple_cmms_ndt_inspection_companies_perth} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-doha" element={<LazyRoute Component={ErpTriple_cmms_ndt_inspection_companies_doha} />} />
                  <Route path="/erp/cmms-ndt-inspection-companies-kuala-lumpur" element={<LazyRoute Component={ErpTriple_cmms_ndt_inspection_companies_kuala_lumpur} />} />
                  {/* === END ERP Expansion 2026-05-23 routes === */}
                  {/* Reporting — tier-3 (US/CA/EU/AU/NZ) */}
                  <Route path="/ndt-reporting-tulsa" element={<LazyRoute Component={NDTReportingTulsa} />} />
                  <Route path="/ndt-reporting-beaumont" element={<LazyRoute Component={NDTReportingBeaumont} />} />
                  <Route path="/ndt-reporting-mobile" element={<LazyRoute Component={NDTReportingMobile} />} />
                  <Route path="/ndt-reporting-st-louis" element={<LazyRoute Component={NDTReportingStLouis} />} />
                  <Route path="/ndt-reporting-cleveland" element={<LazyRoute Component={NDTReportingCleveland} />} />
                  <Route path="/ndt-reporting-cincinnati" element={<LazyRoute Component={NDTReportingCincinnati} />} />
                  <Route path="/ndt-reporting-nashville" element={<LazyRoute Component={NDTReportingNashville} />} />
                  <Route path="/ndt-reporting-louisville" element={<LazyRoute Component={NDTReportingLouisville} />} />
                  <Route path="/ndt-reporting-kansas-city" element={<LazyRoute Component={NDTReportingKansasCity} />} />
                  <Route path="/ndt-reporting-minneapolis" element={<LazyRoute Component={NDTReportingMinneapolis} />} />
                  <Route path="/ndt-reporting-milwaukee" element={<LazyRoute Component={NDTReportingMilwaukee} />} />
                  <Route path="/ndt-reporting-charlotte" element={<LazyRoute Component={NDTReportingCharlotte} />} />
                  <Route path="/ndt-reporting-toronto" element={<LazyRoute Component={NDTReportingToronto} />} />
                  <Route path="/ndt-reporting-vancouver" element={<LazyRoute Component={NDTReportingVancouver} />} />
                  <Route path="/ndt-reporting-montreal" element={<LazyRoute Component={NDTReportingMontreal} />} />
                  <Route path="/ndt-reporting-fort-mcmurray" element={<LazyRoute Component={NDTReportingFortMcMurray} />} />
                  <Route path="/ndt-reporting-halifax" element={<LazyRoute Component={NDTReportingHalifax} />} />
                  <Route path="/ndt-reporting-glasgow" element={<LazyRoute Component={NDTReportingGlasgow} />} />
                  <Route path="/ndt-reporting-paris" element={<LazyRoute Component={NDTReportingParis} />} />
                  <Route path="/ndt-reporting-madrid" element={<LazyRoute Component={NDTReportingMadrid} />} />
                  <Route path="/ndt-reporting-genoa" element={<LazyRoute Component={NDTReportingGenoa} />} />
                  <Route path="/ndt-reporting-piraeus" element={<LazyRoute Component={NDTReportingPiraeus} />} />
                  <Route path="/ndt-reporting-plymouth" element={<LazyRoute Component={NDTReportingPlymouth} />} />
                  <Route path="/ndt-reporting-newcastle" element={<LazyRoute Component={NDTReportingNewcastle} />} />
                  <Route path="/ndt-reporting-sydney" element={<LazyRoute Component={NDTReportingSydney} />} />
                  <Route path="/ndt-reporting-karratha" element={<LazyRoute Component={NDTReportingKarratha} />} />
                  <Route path="/ndt-reporting-gladstone" element={<LazyRoute Component={NDTReportingGladstone} />} />
                  <Route path="/ndt-reporting-darwin" element={<LazyRoute Component={NDTReportingDarwin} />} />
                  <Route path="/ndt-reporting-auckland" element={<LazyRoute Component={NDTReportingAuckland} />} />
                  <Route path="/ndt-reporting-wellington" element={<LazyRoute Component={NDTReportingWellington} />} />
                  <Route path="/ndt-reporting-christchurch" element={<LazyRoute Component={NDTReportingChristchurch} />} />
                  {/* Tools */}
                  <Route path="/tools" element={<LazyRoute Component={ToolsHub} />} />
                  <Route path="/tools/ndt-method-selector" element={<LazyRoute Component={NDTMethodSelector} />} />
                  <Route path="/tools/ndt-certification-cost-calculator" element={<LazyRoute Component={CertificationCostCalculator} />} />
                  <Route path="/tools/ndt-roi-calculator" element={<LazyRoute Component={ROICalculator} />} />
                  <Route path="/tools/ndt-quick-reference" element={<LazyRoute Component={NDTQuickReference} />} />
                  <Route path="/tools/ultrasonic-thickness-calculator" element={<LazyRoute Component={UltrasonicThicknessCalculator} />} />
                  <Route path="/tools/ut-angle-beam-calculator" element={<LazyRoute Component={UtAngleBeamCalculator} />} />
                  <Route path="/tools/tofd-calculator" element={<LazyRoute Component={TofdCalculator} />} />
                  <Route path="/tools/snt-tc-1a-hours-planner" element={<LazyRoute Component={SntHoursPlanner} />} />
                  <Route path="/tools/api-inspection-interval-calculator" element={<LazyRoute Component={InspectionIntervalCalculator} />} />
                  <Route path="/tools/ultrasonic-a-scan-simulator" element={<LazyRoute Component={UltrasonicAscanSimulator} />} />
                  <Route path="/tools/corrosion-rate-calculator" element={<LazyRoute Component={CorrosionRateCalculator} />} />
                  <Route path="/tools/sound-velocity-reference" element={<LazyRoute Component={SoundVelocityReference} />} />
                  <Route path="/tools/ndt-method-selector-wizard" element={<LazyRoute Component={NDTMethodSelectorNew} />} />
                  <Route path="/embed/ndt-reference" element={<LazyRoute Component={EmbedNDTReference} />} />
                  {/* Resource Pages */}
                  <Route path="/resources/ndt-inspection-checklist" element={<LazyRoute Component={NDTInspectionChecklist} />} />
                  <Route path="/resources/api-653-inspection-template" element={<LazyRoute Component={API653InspectionTemplate} />} />
                  <Route path="/resources/asnt-level-iii-study-guide" element={<LazyRoute Component={ASNTLevelIIIStudyGuide} />} />
                  <Route path="/resources/ndt-procedure-template" element={<LazyRoute Component={NDTProcedureTemplate} />} />
                  <Route path="/resources/ndt-safety-checklist" element={<LazyRoute Component={NDTSafetyChecklist} />} />
                  <Route path="/resources/training-requirements-matrix" element={<LazyRoute Component={TrainingRequirementsMatrix} />} />
                  <Route path="/resources/api-510-inspection-report" element={<LazyRoute Component={API510InspectionReport} />} />
                  <Route path="/resources/api-570-piping-inspection-record" element={<LazyRoute Component={API570PipingInspectionRecord} />} />
                  <Route path="/resources/daily-progress-report-dpr" element={<LazyRoute Component={DailyProgressReportDPR} />} />
                  <Route path="/resources/pwht-record" element={<LazyRoute Component={PWHTRecord} />} />
                  <Route path="/resources/rbi-worksheet" element={<LazyRoute Component={RBIWorksheet} />} />
                  <Route path="/resources/calibration-certificate-template" element={<LazyRoute Component={CalibrationCertificateTemplate} />} />
                  <Route path="/resources/welder-qualification-test-wpqr" element={<LazyRoute Component={WelderQualificationTestWPQR} />} />
                  <Route path="/resources/ndt-written-practice-template" element={<LazyRoute Component={NDTWrittenPracticeTemplate} />} />
                  <Route path="/resources/inspection-test-plan-itp" element={<LazyRoute Component={InspectionTestPlanITP} />} />
                  <Route path="/resources/audit-finding-tracker" element={<LazyRoute Component={AuditFindingTracker} />} />
                  {/* Content Pages */}
                  <Route path="/ndt-industry-statistics" element={<LazyRoute Component={NDTIndustryStatistics} />} />
                  <Route path="/ndt-complete-guide" element={<LazyRoute Component={UltimateGuideNDT} />} />
                  <Route path="/api-inspector-guide" element={<LazyRoute Component={UltimateGuideAPIInspection} />} />
                  <Route path="/ndt-standards-comparison" element={<LazyRoute Component={NDTStandardsComparison} />} />
                  <Route path="/ndt-equipment-guide" element={<LazyRoute Component={NDTEquipmentGuide} />} />
                  <Route path="/ndt-learning-path" element={<LazyRoute Component={NDTLearningPath} />} />
                  {/* PART A: 120 US Method+Location Pages (20 cities × 6 methods) */}
                  <Route path="/ultrasonic-testing-new-york" element={<LazyRoute Component={UltrasonicTestingNewYork} />} />
                  <Route path="/radiographic-testing-new-york" element={<LazyRoute Component={RadiographicTestingNewYork} />} />
                  <Route path="/magnetic-particle-testing-new-york" element={<LazyRoute Component={MagneticParticleTestingNewYork} />} />
                  <Route path="/penetrant-testing-new-york" element={<LazyRoute Component={PenetrantTestingNewYork} />} />
                  <Route path="/eddy-current-testing-new-york" element={<LazyRoute Component={EddyCurrentTestingNewYork} />} />
                  <Route path="/visual-testing-new-york" element={<LazyRoute Component={VisualTestingNewYork} />} />
                  <Route path="/ultrasonic-testing-boston" element={<LazyRoute Component={UltrasonicTestingBoston} />} />
                  <Route path="/radiographic-testing-boston" element={<LazyRoute Component={RadiographicTestingBoston} />} />
                  <Route path="/magnetic-particle-testing-boston" element={<LazyRoute Component={MagneticParticleTestingBoston} />} />
                  <Route path="/penetrant-testing-boston" element={<LazyRoute Component={PenetrantTestingBoston} />} />
                  <Route path="/eddy-current-testing-boston" element={<LazyRoute Component={EddyCurrentTestingBoston} />} />
                  <Route path="/visual-testing-boston" element={<LazyRoute Component={VisualTestingBoston} />} />
                  <Route path="/ultrasonic-testing-atlanta" element={<LazyRoute Component={UltrasonicTestingAtlanta} />} />
                  <Route path="/radiographic-testing-atlanta" element={<LazyRoute Component={RadiographicTestingAtlanta} />} />
                  <Route path="/magnetic-particle-testing-atlanta" element={<LazyRoute Component={MagneticParticleTestingAtlanta} />} />
                  <Route path="/penetrant-testing-atlanta" element={<LazyRoute Component={PenetrantTestingAtlanta} />} />
                  <Route path="/eddy-current-testing-atlanta" element={<LazyRoute Component={EddyCurrentTestingAtlanta} />} />
                  <Route path="/visual-testing-atlanta" element={<LazyRoute Component={VisualTestingAtlanta} />} />
                  <Route path="/ultrasonic-testing-miami" element={<LazyRoute Component={UltrasonicTestingMiami} />} />
                  <Route path="/radiographic-testing-miami" element={<LazyRoute Component={RadiographicTestingMiami} />} />
                  <Route path="/magnetic-particle-testing-miami" element={<LazyRoute Component={MagneticParticleTestingMiami} />} />
                  <Route path="/penetrant-testing-miami" element={<LazyRoute Component={PenetrantTestingMiami} />} />
                  <Route path="/eddy-current-testing-miami" element={<LazyRoute Component={EddyCurrentTestingMiami} />} />
                  <Route path="/visual-testing-miami" element={<LazyRoute Component={VisualTestingMiami} />} />
                  <Route path="/ultrasonic-testing-washington-dc" element={<LazyRoute Component={UltrasonicTestingWashingtonDc} />} />
                  <Route path="/radiographic-testing-washington-dc" element={<LazyRoute Component={RadiographicTestingWashingtonDc} />} />
                  <Route path="/magnetic-particle-testing-washington-dc" element={<LazyRoute Component={MagneticParticleTestingWashingtonDc} />} />
                  <Route path="/penetrant-testing-washington-dc" element={<LazyRoute Component={PenetrantTestingWashingtonDc} />} />
                  <Route path="/eddy-current-testing-washington-dc" element={<LazyRoute Component={EddyCurrentTestingWashingtonDc} />} />
                  <Route path="/visual-testing-washington-dc" element={<LazyRoute Component={VisualTestingWashingtonDc} />} />
                  <Route path="/ultrasonic-testing-nashville" element={<LazyRoute Component={UltrasonicTestingNashville} />} />
                  <Route path="/radiographic-testing-nashville" element={<LazyRoute Component={RadiographicTestingNashville} />} />
                  <Route path="/magnetic-particle-testing-nashville" element={<LazyRoute Component={MagneticParticleTestingNashville} />} />
                  <Route path="/penetrant-testing-nashville" element={<LazyRoute Component={PenetrantTestingNashville} />} />
                  <Route path="/eddy-current-testing-nashville" element={<LazyRoute Component={EddyCurrentTestingNashville} />} />
                  <Route path="/visual-testing-nashville" element={<LazyRoute Component={VisualTestingNashville} />} />
                  <Route path="/ultrasonic-testing-minneapolis" element={<LazyRoute Component={UltrasonicTestingMinneapolis} />} />
                  <Route path="/radiographic-testing-minneapolis" element={<LazyRoute Component={RadiographicTestingMinneapolis} />} />
                  <Route path="/magnetic-particle-testing-minneapolis" element={<LazyRoute Component={MagneticParticleTestingMinneapolis} />} />
                  <Route path="/penetrant-testing-minneapolis" element={<LazyRoute Component={PenetrantTestingMinneapolis} />} />
                  <Route path="/eddy-current-testing-minneapolis" element={<LazyRoute Component={EddyCurrentTestingMinneapolis} />} />
                  <Route path="/visual-testing-minneapolis" element={<LazyRoute Component={VisualTestingMinneapolis} />} />
                  <Route path="/ultrasonic-testing-cleveland" element={<LazyRoute Component={UltrasonicTestingCleveland} />} />
                  <Route path="/radiographic-testing-cleveland" element={<LazyRoute Component={RadiographicTestingCleveland} />} />
                  <Route path="/magnetic-particle-testing-cleveland" element={<LazyRoute Component={MagneticParticleTestingCleveland} />} />
                  <Route path="/penetrant-testing-cleveland" element={<LazyRoute Component={PenetrantTestingCleveland} />} />
                  <Route path="/eddy-current-testing-cleveland" element={<LazyRoute Component={EddyCurrentTestingCleveland} />} />
                  <Route path="/visual-testing-cleveland" element={<LazyRoute Component={VisualTestingCleveland} />} />
                  <Route path="/ultrasonic-testing-baltimore" element={<LazyRoute Component={UltrasonicTestingBaltimore} />} />
                  <Route path="/radiographic-testing-baltimore" element={<LazyRoute Component={RadiographicTestingBaltimore} />} />
                  <Route path="/magnetic-particle-testing-baltimore" element={<LazyRoute Component={MagneticParticleTestingBaltimore} />} />
                  <Route path="/penetrant-testing-baltimore" element={<LazyRoute Component={PenetrantTestingBaltimore} />} />
                  <Route path="/eddy-current-testing-baltimore" element={<LazyRoute Component={EddyCurrentTestingBaltimore} />} />
                  <Route path="/visual-testing-baltimore" element={<LazyRoute Component={VisualTestingBaltimore} />} />
                  <Route path="/ultrasonic-testing-tampa" element={<LazyRoute Component={UltrasonicTestingTampa} />} />
                  <Route path="/radiographic-testing-tampa" element={<LazyRoute Component={RadiographicTestingTampa} />} />
                  <Route path="/magnetic-particle-testing-tampa" element={<LazyRoute Component={MagneticParticleTestingTampa} />} />
                  <Route path="/penetrant-testing-tampa" element={<LazyRoute Component={PenetrantTestingTampa} />} />
                  <Route path="/eddy-current-testing-tampa" element={<LazyRoute Component={EddyCurrentTestingTampa} />} />
                  <Route path="/visual-testing-tampa" element={<LazyRoute Component={VisualTestingTampa} />} />
                  <Route path="/ultrasonic-testing-charlotte" element={<LazyRoute Component={UltrasonicTestingCharlotte} />} />
                  <Route path="/radiographic-testing-charlotte" element={<LazyRoute Component={RadiographicTestingCharlotte} />} />
                  <Route path="/magnetic-particle-testing-charlotte" element={<LazyRoute Component={MagneticParticleTestingCharlotte} />} />
                  <Route path="/penetrant-testing-charlotte" element={<LazyRoute Component={PenetrantTestingCharlotte} />} />
                  <Route path="/eddy-current-testing-charlotte" element={<LazyRoute Component={EddyCurrentTestingCharlotte} />} />
                  <Route path="/visual-testing-charlotte" element={<LazyRoute Component={VisualTestingCharlotte} />} />
                  <Route path="/ultrasonic-testing-indianapolis" element={<LazyRoute Component={UltrasonicTestingIndianapolis} />} />
                  <Route path="/radiographic-testing-indianapolis" element={<LazyRoute Component={RadiographicTestingIndianapolis} />} />
                  <Route path="/magnetic-particle-testing-indianapolis" element={<LazyRoute Component={MagneticParticleTestingIndianapolis} />} />
                  <Route path="/penetrant-testing-indianapolis" element={<LazyRoute Component={PenetrantTestingIndianapolis} />} />
                  <Route path="/eddy-current-testing-indianapolis" element={<LazyRoute Component={EddyCurrentTestingIndianapolis} />} />
                  <Route path="/visual-testing-indianapolis" element={<LazyRoute Component={VisualTestingIndianapolis} />} />
                  <Route path="/ultrasonic-testing-san-diego" element={<LazyRoute Component={UltrasonicTestingSanDiego} />} />
                  <Route path="/radiographic-testing-san-diego" element={<LazyRoute Component={RadiographicTestingSanDiego} />} />
                  <Route path="/magnetic-particle-testing-san-diego" element={<LazyRoute Component={MagneticParticleTestingSanDiego} />} />
                  <Route path="/penetrant-testing-san-diego" element={<LazyRoute Component={PenetrantTestingSanDiego} />} />
                  <Route path="/eddy-current-testing-san-diego" element={<LazyRoute Component={EddyCurrentTestingSanDiego} />} />
                  <Route path="/visual-testing-san-diego" element={<LazyRoute Component={VisualTestingSanDiego} />} />
                  <Route path="/ultrasonic-testing-portland" element={<LazyRoute Component={UltrasonicTestingPortland} />} />
                  <Route path="/radiographic-testing-portland" element={<LazyRoute Component={RadiographicTestingPortland} />} />
                  <Route path="/magnetic-particle-testing-portland" element={<LazyRoute Component={MagneticParticleTestingPortland} />} />
                  <Route path="/penetrant-testing-portland" element={<LazyRoute Component={PenetrantTestingPortland} />} />
                  <Route path="/eddy-current-testing-portland" element={<LazyRoute Component={EddyCurrentTestingPortland} />} />
                  <Route path="/visual-testing-portland" element={<LazyRoute Component={VisualTestingPortland} />} />
                  <Route path="/ultrasonic-testing-salt-lake-city" element={<LazyRoute Component={UltrasonicTestingSaltLakeCity} />} />
                  <Route path="/radiographic-testing-salt-lake-city" element={<LazyRoute Component={RadiographicTestingSaltLakeCity} />} />
                  <Route path="/magnetic-particle-testing-salt-lake-city" element={<LazyRoute Component={MagneticParticleTestingSaltLakeCity} />} />
                  <Route path="/penetrant-testing-salt-lake-city" element={<LazyRoute Component={PenetrantTestingSaltLakeCity} />} />
                  <Route path="/eddy-current-testing-salt-lake-city" element={<LazyRoute Component={EddyCurrentTestingSaltLakeCity} />} />
                  <Route path="/visual-testing-salt-lake-city" element={<LazyRoute Component={VisualTestingSaltLakeCity} />} />
                  <Route path="/ultrasonic-testing-kansas-city" element={<LazyRoute Component={UltrasonicTestingKansasCity} />} />
                  <Route path="/radiographic-testing-kansas-city" element={<LazyRoute Component={RadiographicTestingKansasCity} />} />
                  <Route path="/magnetic-particle-testing-kansas-city" element={<LazyRoute Component={MagneticParticleTestingKansasCity} />} />
                  <Route path="/penetrant-testing-kansas-city" element={<LazyRoute Component={PenetrantTestingKansasCity} />} />
                  <Route path="/eddy-current-testing-kansas-city" element={<LazyRoute Component={EddyCurrentTestingKansasCity} />} />
                  <Route path="/visual-testing-kansas-city" element={<LazyRoute Component={VisualTestingKansasCity} />} />
                  <Route path="/ultrasonic-testing-st-louis" element={<LazyRoute Component={UltrasonicTestingStLouis} />} />
                  <Route path="/radiographic-testing-st-louis" element={<LazyRoute Component={RadiographicTestingStLouis} />} />
                  <Route path="/magnetic-particle-testing-st-louis" element={<LazyRoute Component={MagneticParticleTestingStLouis} />} />
                  <Route path="/penetrant-testing-st-louis" element={<LazyRoute Component={PenetrantTestingStLouis} />} />
                  <Route path="/eddy-current-testing-st-louis" element={<LazyRoute Component={EddyCurrentTestingStLouis} />} />
                  <Route path="/visual-testing-st-louis" element={<LazyRoute Component={VisualTestingStLouis} />} />
                  <Route path="/ultrasonic-testing-milwaukee" element={<LazyRoute Component={UltrasonicTestingMilwaukee} />} />
                  <Route path="/radiographic-testing-milwaukee" element={<LazyRoute Component={RadiographicTestingMilwaukee} />} />
                  <Route path="/magnetic-particle-testing-milwaukee" element={<LazyRoute Component={MagneticParticleTestingMilwaukee} />} />
                  <Route path="/penetrant-testing-milwaukee" element={<LazyRoute Component={PenetrantTestingMilwaukee} />} />
                  <Route path="/eddy-current-testing-milwaukee" element={<LazyRoute Component={EddyCurrentTestingMilwaukee} />} />
                  <Route path="/visual-testing-milwaukee" element={<LazyRoute Component={VisualTestingMilwaukee} />} />
                  <Route path="/ultrasonic-testing-cincinnati" element={<LazyRoute Component={UltrasonicTestingCincinnati} />} />
                  <Route path="/radiographic-testing-cincinnati" element={<LazyRoute Component={RadiographicTestingCincinnati} />} />
                  <Route path="/magnetic-particle-testing-cincinnati" element={<LazyRoute Component={MagneticParticleTestingCincinnati} />} />
                  <Route path="/penetrant-testing-cincinnati" element={<LazyRoute Component={PenetrantTestingCincinnati} />} />
                  <Route path="/eddy-current-testing-cincinnati" element={<LazyRoute Component={EddyCurrentTestingCincinnati} />} />
                  <Route path="/visual-testing-cincinnati" element={<LazyRoute Component={VisualTestingCincinnati} />} />
                  <Route path="/ultrasonic-testing-jacksonville" element={<LazyRoute Component={UltrasonicTestingJacksonville} />} />
                  <Route path="/radiographic-testing-jacksonville" element={<LazyRoute Component={RadiographicTestingJacksonville} />} />
                  <Route path="/magnetic-particle-testing-jacksonville" element={<LazyRoute Component={MagneticParticleTestingJacksonville} />} />
                  <Route path="/penetrant-testing-jacksonville" element={<LazyRoute Component={PenetrantTestingJacksonville} />} />
                  <Route path="/eddy-current-testing-jacksonville" element={<LazyRoute Component={EddyCurrentTestingJacksonville} />} />
                  <Route path="/visual-testing-jacksonville" element={<LazyRoute Component={VisualTestingJacksonville} />} />
                  {/* PART B: 60 EU Method+Location Pages (10 cities × 6 methods) */}
                  <Route path="/ultrasonic-testing-aberdeen" element={<LazyRoute Component={UltrasonicTestingAberdeen} />} />
                  <Route path="/radiographic-testing-aberdeen" element={<LazyRoute Component={RadiographicTestingAberdeen} />} />
                  <Route path="/magnetic-particle-testing-aberdeen" element={<LazyRoute Component={MagneticParticleTestingAberdeen} />} />
                  <Route path="/penetrant-testing-aberdeen" element={<LazyRoute Component={PenetrantTestingAberdeen} />} />
                  <Route path="/eddy-current-testing-aberdeen" element={<LazyRoute Component={EddyCurrentTestingAberdeen} />} />
                  <Route path="/visual-testing-aberdeen" element={<LazyRoute Component={VisualTestingAberdeen} />} />
                  <Route path="/ultrasonic-testing-hamburg" element={<LazyRoute Component={UltrasonicTestingHamburg} />} />
                  <Route path="/radiographic-testing-hamburg" element={<LazyRoute Component={RadiographicTestingHamburg} />} />
                  <Route path="/magnetic-particle-testing-hamburg" element={<LazyRoute Component={MagneticParticleTestingHamburg} />} />
                  <Route path="/penetrant-testing-hamburg" element={<LazyRoute Component={PenetrantTestingHamburg} />} />
                  <Route path="/eddy-current-testing-hamburg" element={<LazyRoute Component={EddyCurrentTestingHamburg} />} />
                  <Route path="/visual-testing-hamburg" element={<LazyRoute Component={VisualTestingHamburg} />} />
                  <Route path="/ultrasonic-testing-rotterdam" element={<LazyRoute Component={UltrasonicTestingRotterdam} />} />
                  <Route path="/radiographic-testing-rotterdam" element={<LazyRoute Component={RadiographicTestingRotterdam} />} />
                  <Route path="/magnetic-particle-testing-rotterdam" element={<LazyRoute Component={MagneticParticleTestingRotterdam} />} />
                  <Route path="/penetrant-testing-rotterdam" element={<LazyRoute Component={PenetrantTestingRotterdam} />} />
                  <Route path="/eddy-current-testing-rotterdam" element={<LazyRoute Component={EddyCurrentTestingRotterdam} />} />
                  <Route path="/visual-testing-rotterdam" element={<LazyRoute Component={VisualTestingRotterdam} />} />
                  <Route path="/ultrasonic-testing-stavanger" element={<LazyRoute Component={UltrasonicTestingStavanger} />} />
                  <Route path="/radiographic-testing-stavanger" element={<LazyRoute Component={RadiographicTestingStavanger} />} />
                  <Route path="/magnetic-particle-testing-stavanger" element={<LazyRoute Component={MagneticParticleTestingStavanger} />} />
                  <Route path="/penetrant-testing-stavanger" element={<LazyRoute Component={PenetrantTestingStavanger} />} />
                  <Route path="/eddy-current-testing-stavanger" element={<LazyRoute Component={EddyCurrentTestingStavanger} />} />
                  <Route path="/visual-testing-stavanger" element={<LazyRoute Component={VisualTestingStavanger} />} />
                  <Route path="/ultrasonic-testing-antwerp" element={<LazyRoute Component={UltrasonicTestingAntwerp} />} />
                  <Route path="/radiographic-testing-antwerp" element={<LazyRoute Component={RadiographicTestingAntwerp} />} />
                  <Route path="/magnetic-particle-testing-antwerp" element={<LazyRoute Component={MagneticParticleTestingAntwerp} />} />
                  <Route path="/penetrant-testing-antwerp" element={<LazyRoute Component={PenetrantTestingAntwerp} />} />
                  <Route path="/eddy-current-testing-antwerp" element={<LazyRoute Component={EddyCurrentTestingAntwerp} />} />
                  <Route path="/visual-testing-antwerp" element={<LazyRoute Component={VisualTestingAntwerp} />} />
                  <Route path="/ultrasonic-testing-marseille" element={<LazyRoute Component={UltrasonicTestingMarseille} />} />
                  <Route path="/radiographic-testing-marseille" element={<LazyRoute Component={RadiographicTestingMarseille} />} />
                  <Route path="/magnetic-particle-testing-marseille" element={<LazyRoute Component={MagneticParticleTestingMarseille} />} />
                  <Route path="/penetrant-testing-marseille" element={<LazyRoute Component={PenetrantTestingMarseille} />} />
                  <Route path="/eddy-current-testing-marseille" element={<LazyRoute Component={EddyCurrentTestingMarseille} />} />
                  <Route path="/visual-testing-marseille" element={<LazyRoute Component={VisualTestingMarseille} />} />
                  <Route path="/ultrasonic-testing-milan" element={<LazyRoute Component={UltrasonicTestingMilan} />} />
                  <Route path="/radiographic-testing-milan" element={<LazyRoute Component={RadiographicTestingMilan} />} />
                  <Route path="/magnetic-particle-testing-milan" element={<LazyRoute Component={MagneticParticleTestingMilan} />} />
                  <Route path="/penetrant-testing-milan" element={<LazyRoute Component={PenetrantTestingMilan} />} />
                  <Route path="/eddy-current-testing-milan" element={<LazyRoute Component={EddyCurrentTestingMilan} />} />
                  <Route path="/visual-testing-milan" element={<LazyRoute Component={VisualTestingMilan} />} />
                  <Route path="/ultrasonic-testing-barcelona" element={<LazyRoute Component={UltrasonicTestingBarcelona} />} />
                  <Route path="/radiographic-testing-barcelona" element={<LazyRoute Component={RadiographicTestingBarcelona} />} />
                  <Route path="/magnetic-particle-testing-barcelona" element={<LazyRoute Component={MagneticParticleTestingBarcelona} />} />
                  <Route path="/penetrant-testing-barcelona" element={<LazyRoute Component={PenetrantTestingBarcelona} />} />
                  <Route path="/eddy-current-testing-barcelona" element={<LazyRoute Component={EddyCurrentTestingBarcelona} />} />
                  <Route path="/visual-testing-barcelona" element={<LazyRoute Component={VisualTestingBarcelona} />} />
                  <Route path="/ultrasonic-testing-gdansk" element={<LazyRoute Component={UltrasonicTestingGdansk} />} />
                  <Route path="/radiographic-testing-gdansk" element={<LazyRoute Component={RadiographicTestingGdansk} />} />
                  <Route path="/magnetic-particle-testing-gdansk" element={<LazyRoute Component={MagneticParticleTestingGdansk} />} />
                  <Route path="/penetrant-testing-gdansk" element={<LazyRoute Component={PenetrantTestingGdansk} />} />
                  <Route path="/eddy-current-testing-gdansk" element={<LazyRoute Component={EddyCurrentTestingGdansk} />} />
                  <Route path="/visual-testing-gdansk" element={<LazyRoute Component={VisualTestingGdansk} />} />
                  <Route path="/ultrasonic-testing-edinburgh" element={<LazyRoute Component={UltrasonicTestingEdinburgh} />} />
                  <Route path="/radiographic-testing-edinburgh" element={<LazyRoute Component={RadiographicTestingEdinburgh} />} />
                  <Route path="/magnetic-particle-testing-edinburgh" element={<LazyRoute Component={MagneticParticleTestingEdinburgh} />} />
                  <Route path="/penetrant-testing-edinburgh" element={<LazyRoute Component={PenetrantTestingEdinburgh} />} />
                  <Route path="/eddy-current-testing-edinburgh" element={<LazyRoute Component={EddyCurrentTestingEdinburgh} />} />
                  <Route path="/visual-testing-edinburgh" element={<LazyRoute Component={VisualTestingEdinburgh} />} />
                  {/* PART C: 33 High-Value Pages */}
                  <Route path="/ndt-training-houston" element={<LazyRoute Component={NdtTrainingHouston} />} />
                  <Route path="/ndt-training-new-york" element={<LazyRoute Component={NdtTrainingNewYork} />} />
                  <Route path="/ndt-training-los-angeles" element={<LazyRoute Component={NdtTrainingLosAngeles} />} />
                  <Route path="/ndt-training-chicago" element={<LazyRoute Component={NdtTrainingChicago} />} />
                  <Route path="/ndt-training-denver" element={<LazyRoute Component={NdtTrainingDenver} />} />
                  <Route path="/ndt-training-new-orleans" element={<LazyRoute Component={NdtTrainingNewOrleans} />} />
                  <Route path="/ndt-training-dallas" element={<LazyRoute Component={NdtTrainingDallas} />} />
                  <Route path="/ndt-training-philadelphia" element={<LazyRoute Component={NdtTrainingPhiladelphia} />} />
                  <Route path="/ndt-training-pittsburgh" element={<LazyRoute Component={NdtTrainingPittsburgh} />} />
                  <Route path="/ndt-training-atlanta" element={<LazyRoute Component={NdtTrainingAtlanta} />} />
                  {/* === Training expansion 2026-05-16 — 88 new city + country training pages === */}
                  <Route path="/ndt-training-abu-dhabi" element={<LazyRoute Component={NDTTrainingAbuDhabi} />} />
                  <Route path="/ndt-training-dammam" element={<LazyRoute Component={NDTTrainingDammam} />} />
                  <Route path="/ndt-training-jubail" element={<LazyRoute Component={NDTTrainingJubail} />} />
                  <Route path="/ndt-training-yanbu" element={<LazyRoute Component={NDTTrainingYanbu} />} />
                  <Route path="/ndt-training-sharjah" element={<LazyRoute Component={NDTTrainingSharjah} />} />
                  <Route path="/ndt-training-ras-al-khaimah" element={<LazyRoute Component={NDTTrainingRasAlKhaimah} />} />
                  <Route path="/ndt-training-manama" element={<LazyRoute Component={NDTTrainingManama} />} />
                  <Route path="/ndt-training-muscat" element={<LazyRoute Component={NDTTrainingMuscat} />} />
                  <Route path="/ndt-training-sohar" element={<LazyRoute Component={NDTTrainingSohar} />} />
                  <Route path="/ndt-training-kuwait" element={<LazyRoute Component={NDTTrainingKuwait} />} />
                  <Route path="/ndt-training-qatar" element={<LazyRoute Component={NDTTrainingQatar} />} />
                  <Route path="/ndt-training-anchorage" element={<LazyRoute Component={NDTTrainingAnchorage} />} />
                  <Route path="/ndt-training-austin" element={<LazyRoute Component={NDTTrainingAustin} />} />
                  <Route path="/ndt-training-baton-rouge" element={<LazyRoute Component={NDTTrainingBatonRouge} />} />
                  <Route path="/ndt-training-beaumont" element={<LazyRoute Component={NDTTrainingBeaumont} />} />
                  <Route path="/ndt-training-cincinnati" element={<LazyRoute Component={NDTTrainingCincinnati} />} />
                  <Route path="/ndt-training-cleveland" element={<LazyRoute Component={NDTTrainingCleveland} />} />
                  <Route path="/ndt-training-corpus-christi" element={<LazyRoute Component={NDTTrainingCorpusChristi} />} />
                  <Route path="/ndt-training-detroit" element={<LazyRoute Component={NDTTrainingDetroit} />} />
                  <Route path="/ndt-training-fort-worth" element={<LazyRoute Component={NDTTrainingFortWorth} />} />
                  <Route path="/ndt-training-kansas-city" element={<LazyRoute Component={NDTTrainingKansasCity} />} />
                  <Route path="/ndt-training-lake-charles" element={<LazyRoute Component={NDTTrainingLakeCharles} />} />
                  <Route path="/ndt-training-midland" element={<LazyRoute Component={NDTTrainingMidland} />} />
                  <Route path="/ndt-training-milwaukee" element={<LazyRoute Component={NDTTrainingMilwaukee} />} />
                  <Route path="/ndt-training-minneapolis" element={<LazyRoute Component={NDTTrainingMinneapolis} />} />
                  <Route path="/ndt-training-mobile" element={<LazyRoute Component={NDTTrainingMobile} />} />
                  <Route path="/ndt-training-nashville" element={<LazyRoute Component={NDTTrainingNashville} />} />
                  <Route path="/ndt-training-oklahoma-city" element={<LazyRoute Component={NDTTrainingOklahomaCity} />} />
                  <Route path="/ndt-training-st-louis" element={<LazyRoute Component={NDTTrainingStLouis} />} />
                  <Route path="/ndt-training-tulsa" element={<LazyRoute Component={NDTTrainingTulsa} />} />
                  <Route path="/ndt-training-jacksonville" element={<LazyRoute Component={NDTTrainingJacksonville} />} />
                  <Route path="/ndt-training-miami" element={<LazyRoute Component={NDTTrainingMiami} />} />
                  <Route path="/ndt-training-portland" element={<LazyRoute Component={NDTTrainingPortland} />} />
                  <Route path="/ndt-training-salt-lake-city" element={<LazyRoute Component={NDTTrainingSaltLakeCity} />} />
                  <Route path="/ndt-training-san-diego" element={<LazyRoute Component={NDTTrainingSanDiego} />} />
                  <Route path="/ndt-training-tampa" element={<LazyRoute Component={NDTTrainingTampa} />} />
                  <Route path="/ndt-training-washington-dc" element={<LazyRoute Component={NDTTrainingWashingtonDc} />} />
                  <Route path="/ndt-training-baltimore" element={<LazyRoute Component={NDTTrainingBaltimore} />} />
                  <Route path="/ndt-training-indianapolis" element={<LazyRoute Component={NDTTrainingIndianapolis} />} />
                  <Route path="/ndt-training-boston" element={<LazyRoute Component={NDTTrainingBoston} />} />
                  <Route path="/ndt-training-seattle" element={<LazyRoute Component={NDTTrainingSeattle} />} />
                  <Route path="/ndt-training-calgary" element={<LazyRoute Component={NDTTrainingCalgary} />} />
                  <Route path="/ndt-training-edmonton" element={<LazyRoute Component={NDTTrainingEdmonton} />} />
                  <Route path="/ndt-training-fort-mcmurray" element={<LazyRoute Component={NDTTrainingFortMcmurray} />} />
                  <Route path="/ndt-training-halifax" element={<LazyRoute Component={NDTTrainingHalifax} />} />
                  <Route path="/ndt-training-montreal" element={<LazyRoute Component={NDTTrainingMontreal} />} />
                  <Route path="/ndt-training-vancouver" element={<LazyRoute Component={NDTTrainingVancouver} />} />
                  <Route path="/ndt-training-winnipeg" element={<LazyRoute Component={NDTTrainingWinnipeg} />} />
                  <Route path="/ndt-training-sarnia" element={<LazyRoute Component={NDTTrainingSarnia} />} />
                  <Route path="/ndt-training-saint-john" element={<LazyRoute Component={NDTTrainingSaintJohn} />} />
                  <Route path="/ndt-training-bangalore" element={<LazyRoute Component={NDTTrainingBangalore} />} />
                  <Route path="/ndt-training-chennai" element={<LazyRoute Component={NDTTrainingChennai} />} />
                  <Route path="/ndt-training-delhi" element={<LazyRoute Component={NDTTrainingDelhi} />} />
                  <Route path="/ndt-training-kochi" element={<LazyRoute Component={NDTTrainingKochi} />} />
                  <Route path="/ndt-training-kolkata" element={<LazyRoute Component={NDTTrainingKolkata} />} />
                  <Route path="/ndt-training-mumbai" element={<LazyRoute Component={NDTTrainingMumbai} />} />
                  <Route path="/ndt-training-ho-chi-minh" element={<LazyRoute Component={NDTTrainingHoChiMinh} />} />
                  <Route path="/ndt-training-kuala-lumpur" element={<LazyRoute Component={NDTTrainingKualaLumpur} />} />
                  <Route path="/ndt-training-shanghai" element={<LazyRoute Component={NDTTrainingShanghai} />} />
                  <Route path="/ndt-training-beijing" element={<LazyRoute Component={NDTTrainingBeijing} />} />
                  <Route path="/ndt-training-shenzhen" element={<LazyRoute Component={NDTTrainingShenzhen} />} />
                  <Route path="/ndt-training-guangzhou" element={<LazyRoute Component={NDTTrainingGuangzhou} />} />
                  <Route path="/ndt-training-tianjin" element={<LazyRoute Component={NDTTrainingTianjin} />} />
                  <Route path="/ndt-training-qingdao" element={<LazyRoute Component={NDTTrainingQingdao} />} />
                  <Route path="/ndt-training-adelaide" element={<LazyRoute Component={NDTTrainingAdelaide} />} />
                  <Route path="/ndt-training-newcastle" element={<LazyRoute Component={NDTTrainingNewcastle} />} />
                  <Route path="/ndt-training-gladstone" element={<LazyRoute Component={NDTTrainingGladstone} />} />
                  <Route path="/ndt-training-darwin" element={<LazyRoute Component={NDTTrainingDarwin} />} />
                  <Route path="/ndt-training-brisbane" element={<LazyRoute Component={NDTTrainingBrisbane} />} />
                  <Route path="/ndt-training-melbourne" element={<LazyRoute Component={NDTTrainingMelbourne} />} />
                  <Route path="/ndt-training-perth" element={<LazyRoute Component={NDTTrainingPerth} />} />
                  <Route path="/ndt-training-sydney" element={<LazyRoute Component={NDTTrainingSydney} />} />
                  <Route path="/ndt-training-london" element={<LazyRoute Component={NDTTrainingLondon} />} />
                  <Route path="/ndt-training-glasgow" element={<LazyRoute Component={NDTTrainingGlasgow} />} />
                  <Route path="/ndt-training-edinburgh" element={<LazyRoute Component={NDTTrainingEdinburgh} />} />
                  <Route path="/ndt-training-oslo" element={<LazyRoute Component={NDTTrainingOslo} />} />
                  <Route path="/ndt-training-stavanger" element={<LazyRoute Component={NDTTrainingStavanger} />} />
                  <Route path="/ndt-training-rotterdam" element={<LazyRoute Component={NDTTrainingRotterdam} />} />
                  <Route path="/ndt-training-antwerp" element={<LazyRoute Component={NDTTrainingAntwerp} />} />
                  <Route path="/ndt-training-barcelona" element={<LazyRoute Component={NDTTrainingBarcelona} />} />
                  <Route path="/ndt-training-hamburg" element={<LazyRoute Component={NDTTrainingHamburg} />} />
                  <Route path="/ndt-training-marseille" element={<LazyRoute Component={NDTTrainingMarseille} />} />
                  <Route path="/ndt-training-paris" element={<LazyRoute Component={NDTTrainingParis} />} />
                  <Route path="/ndt-training-milan" element={<LazyRoute Component={NDTTrainingMilan} />} />
                  <Route path="/ndt-training-gdansk" element={<LazyRoute Component={NDTTrainingGdansk} />} />
                  <Route path="/ndt-training-lagos" element={<LazyRoute Component={NDTTrainingLagos} />} />
                  <Route path="/ndt-training-port-harcourt" element={<LazyRoute Component={NDTTrainingPortHarcourt} />} />
                  <Route path="/ndt-training-sao-paulo" element={<LazyRoute Component={NDTTrainingSaoPaulo} />} />
                  <Route path="/ndt-training-mexico-city" element={<LazyRoute Component={NDTTrainingMexicoCity} />} />
                  <Route path="/ndt-training-australia" element={<LazyRoute Component={NDTTrainingAustralia} />} />
                  <Route path="/ndt-training-brazil" element={<LazyRoute Component={NDTTrainingBrazil} />} />
                  <Route path="/ndt-training-canada" element={<LazyRoute Component={NDTTrainingCanada} />} />
                  <Route path="/ndt-training-malaysia" element={<LazyRoute Component={NDTTrainingMalaysia} />} />
                  <Route path="/ndt-training-norway" element={<LazyRoute Component={NDTTrainingNorway} />} />
                  <Route path="/ndt-training-philippines" element={<LazyRoute Component={NDTTrainingPhilippines} />} />
                  <Route path="/ndt-training-south-korea" element={<LazyRoute Component={NDTTrainingSouthKorea} />} />
                  <Route path="/ndt-training-uae" element={<LazyRoute Component={NDTTrainingUae} />} />
                  <Route path="/ndt-training-oman" element={<LazyRoute Component={NDTTrainingOman} />} />
                  <Route path="/ndt-training-nigeria" element={<LazyRoute Component={NDTTrainingNigeria} />} />
                  <Route path="/ndt-training-mexico" element={<LazyRoute Component={NDTTrainingMexico} />} />
                  {/* === Training expansion 2026-05-24 === */}
                  <Route path="/ndt-training-baytown" element={<LazyRoute Component={NDTTrainingBaytown} />} />
                  <Route path="/ndt-training-galveston" element={<LazyRoute Component={NDTTrainingGalveston} />} />
                  <Route path="/ndt-training-odessa" element={<LazyRoute Component={NDTTrainingOdessa} />} />
                  <Route path="/ndt-training-port-arthur" element={<LazyRoute Component={NDTTrainingPortArthur} />} />
                  <Route path="/ndt-training-pasadena-texas" element={<LazyRoute Component={NDTTrainingPasadenaTexas} />} />
                  <Route path="/ndt-training-deer-park" element={<LazyRoute Component={NDTTrainingDeerPark} />} />
                  <Route path="/ndt-training-sugar-land" element={<LazyRoute Component={NDTTrainingSugarLand} />} />
                  <Route path="/ndt-training-jebel-ali" element={<LazyRoute Component={NDTTrainingJebelAli} />} />
                  <Route path="/ndt-training-fujairah" element={<LazyRoute Component={NDTTrainingFujairah} />} />
                  <Route path="/ndt-training-pune" element={<LazyRoute Component={NDTTrainingPune} />} />
                  <Route path="/ndt-training-vadodara" element={<LazyRoute Component={NDTTrainingVadodara} />} />
                  <Route path="/ndt-training-surat" element={<LazyRoute Component={NDTTrainingSurat} />} />
                  <Route path="/ndt-training-huntsville" element={<LazyRoute Component={NDTTrainingHuntsville} />} />
                  <Route path="/ndt-training-orlando" element={<LazyRoute Component={NDTTrainingOrlando} />} />
                  <Route path="/ndt-training-norfolk" element={<LazyRoute Component={NDTTrainingNorfolk} />} />
                  {/* === /Training expansion 2026-05-24 === */}
                  {/* === Training day-2 expansion 2026-05-25 === */}
                  <Route path="/ndt-training-ruwais" element={<LazyRoute Component={NDTTrainingRuwais} />} />
                  <Route path="/ndt-training-mussafah" element={<LazyRoute Component={NDTTrainingMussafah} />} />
                  <Route path="/ndt-training-ras-tanura" element={<LazyRoute Component={NDTTrainingRasTanura} />} />
                  <Route path="/ndt-training-khurais" element={<LazyRoute Component={NDTTrainingKhurais} />} />
                  <Route path="/ndt-training-shaybah" element={<LazyRoute Component={NDTTrainingShaybah} />} />
                  <Route path="/ndt-training-khobar" element={<LazyRoute Component={NDTTrainingKhobar} />} />
                  <Route path="/ndt-training-abqaiq" element={<LazyRoute Component={NDTTrainingAbqaiq} />} />
                  <Route path="/ndt-training-al-zour" element={<LazyRoute Component={NDTTrainingAlZour} />} />
                  <Route path="/ndt-training-kerteh" element={<LazyRoute Component={NDTTrainingKerteh} />} />
                  <Route path="/ndt-training-manila" element={<LazyRoute Component={NDTTrainingManila} />} />
                  <Route path="/ndt-training-bangkok" element={<LazyRoute Component={NDTTrainingBangkok} />} />
                  <Route path="/ndt-training-balikpapan" element={<LazyRoute Component={NDTTrainingBalikpapan} />} />
                  <Route path="/ndt-training-cilacap" element={<LazyRoute Component={NDTTrainingCilacap} />} />
                  <Route path="/ndt-training-pengerang" element={<LazyRoute Component={NDTTrainingPengerang} />} />
                  <Route path="/ndt-training-bintulu" element={<LazyRoute Component={NDTTrainingBintulu} />} />
                  {/* === training expansion 2026-08-07 === */}
                  <Route path="/ndt-training-ras-laffan" element={<LazyRoute Component={NDTTrainingRasLaffan} />} />
                  <Route path="/ndt-training-mesaieed" element={<LazyRoute Component={NDTTrainingMesaieed} />} />
                  <Route path="/ndt-training-ulsan" element={<LazyRoute Component={NDTTrainingUlsan} />} />
                  <Route path="/ndt-training-jurong-island" element={<LazyRoute Component={NDTTrainingJurongIsland} />} />
                  <Route path="/ndt-training-karratha" element={<LazyRoute Component={NDTTrainingKarratha} />} />
                  <Route path="/ndt-training-busan" element={<LazyRoute Component={NDTTrainingBusan} />} />
                  <Route path="/ndt-training-dalian" element={<LazyRoute Component={NDTTrainingDalian} />} />
                  <Route path="/ndt-training-batam" element={<LazyRoute Component={NDTTrainingBatam} />} />
                  <Route path="/ndt-training-point-lisas" element={<LazyRoute Component={NDTTrainingPointLisas} />} />
                  <Route path="/ndt-training-antofagasta" element={<LazyRoute Component={NDTTrainingAntofagasta} />} />
                  <Route path="/ndt-training-nashik" element={<LazyRoute Component={NDTTrainingNashik} />} />
                  {/* === Training expansion 2026-08-11 — US aerospace/shipbuilding/nuclear gap cities === */}
                  <Route path="/ndt-training-wichita" element={<LazyRoute Component={NDTTrainingWichita} />} />
                  <Route path="/ndt-training-east-hartford" element={<LazyRoute Component={NDTTrainingEastHartford} />} />
                  <Route path="/ndt-training-north-charleston" element={<LazyRoute Component={NDTTrainingNorthCharleston} />} />
                  <Route path="/ndt-training-savannah" element={<LazyRoute Component={NDTTrainingSavannah} />} />
                  <Route path="/ndt-training-aiken" element={<LazyRoute Component={NDTTrainingAiken} />} />
                  <Route path="/ndt-training-newport-news" element={<LazyRoute Component={NDTTrainingNewportNews} />} />
                  <Route path="/ndt-training-sioux-falls" element={<LazyRoute Component={NDTTrainingSiouxFalls} />} />
                  <Route path="/ndt-training-fargo" element={<LazyRoute Component={NDTTrainingFargo} />} />
                  <Route path="/ndt-training-topeka" element={<LazyRoute Component={NDTTrainingTopeka} />} />
                  <Route path="/ndt-training-manchester-new-hampshire" element={<LazyRoute Component={NDTTrainingManchesterNewHampshire} />} />
                  <Route path="/ndt-training-gillette" element={<LazyRoute Component={NDTTrainingGillette} />} />
                  <Route path="/ndt-training-cheyenne" element={<LazyRoute Component={NDTTrainingCheyenne} />} />
                  <Route path="/ndt-training-gulfport-mississippi" element={<LazyRoute Component={NDTTrainingGulfportMississippi} />} />
                  <Route path="/ndt-training-elko" element={<LazyRoute Component={NDTTrainingElko} />} />
                  <Route path="/ndt-training-fresno" element={<LazyRoute Component={NDTTrainingFresno} />} />
                  <Route path="/ndt-training-laredo" element={<LazyRoute Component={NDTTrainingLaredo} />} />
                  <Route path="/ndt-training-roanoke" element={<LazyRoute Component={NDTTrainingRoanoke} />} />
                  <Route path="/ndt-training-new-haven" element={<LazyRoute Component={NDTTrainingNewHaven} />} />
                  <Route path="/ndt-training-worcester" element={<LazyRoute Component={NDTTrainingWorcester} />} />
                  <Route path="/ndt-training-springfield-missouri" element={<LazyRoute Component={NDTTrainingSpringfieldMissouri} />} />
                  <Route path="/ndt-training-kalamazoo" element={<LazyRoute Component={NDTTrainingKalamazoo} />} />
                  <Route path="/ndt-training-south-bend" element={<LazyRoute Component={NDTTrainingSouthBend} />} />
                  <Route path="/ndt-training-youngstown" element={<LazyRoute Component={NDTTrainingYoungstown} />} />
                  <Route path="/ndt-training-wilmington-delaware" element={<LazyRoute Component={NDTTrainingWilmingtonDelaware} />} />
                  <Route path="/ndt-training-linden-new-jersey" element={<LazyRoute Component={NDTTrainingLindenNewJersey} />} />
                  <Route path="/ndt-training-victoria-texas" element={<LazyRoute Component={NDTTrainingVictoriaTexas} />} />
                  <Route path="/ndt-training-lubbock" element={<LazyRoute Component={NDTTrainingLubbock} />} />
                  <Route path="/ndt-training-boise" element={<LazyRoute Component={NDTTrainingBoise} />} />
                  <Route path="/ndt-training-lincoln-nebraska" element={<LazyRoute Component={NDTTrainingLincolnNebraska} />} />
                  <Route path="/ndt-training-daytona-beach" element={<LazyRoute Component={NDTTrainingDaytonaBeach} />} />
                  <Route path="/ndt-training-west-palm-beach" element={<LazyRoute Component={NDTTrainingWestPalmBeach} />} />
                  <Route path="/ndt-training-longview-texas" element={<LazyRoute Component={NDTTrainingLongviewTexas} />} />
                  <Route path="/ndt-training-charleston-west-virginia" element={<LazyRoute Component={NDTTrainingCharlestonWestVirginia} />} />
                  <Route path="/ndt-training-akron" element={<LazyRoute Component={NDTTrainingAkron} />} />
                  <Route path="/ndt-training-warner-robins" element={<LazyRoute Component={NDTTrainingWarnerRobins} />} />
                  <Route path="/ndt-training-decatur-alabama" element={<LazyRoute Component={NDTTrainingDecaturAlabama} />} />
                  <Route path="/ndt-training-everett" element={<LazyRoute Component={NDTTrainingEverett} />} />
                  <Route path="/ndt-training-bremerton" element={<LazyRoute Component={NDTTrainingBremerton} />} />
                  <Route path="/ndt-training-pensacola" element={<LazyRoute Component={NDTTrainingPensacola} />} />
                  <Route path="/ndt-training-melbourne-florida" element={<LazyRoute Component={NDTTrainingMelbourneFlorida} />} />
                  <Route path="/ndt-training-greensboro" element={<LazyRoute Component={NDTTrainingGreensboro} />} />
                  <Route path="/ndt-training-columbia-south-carolina" element={<LazyRoute Component={NDTTrainingColumbiaSouthCarolina} />} />
                  <Route path="/ndt-training-augusta" element={<LazyRoute Component={NDTTrainingAugusta} />} />
                  <Route path="/ndt-training-fort-wayne" element={<LazyRoute Component={NDTTrainingFortWayne} />} />
                  <Route path="/ndt-training-evansville" element={<LazyRoute Component={NDTTrainingEvansville} />} />
                  <Route path="/ndt-training-rochester-new-york" element={<LazyRoute Component={NDTTrainingRochesterNewYork} />} />
                  <Route path="/ndt-training-syracuse" element={<LazyRoute Component={NDTTrainingSyracuse} />} />
                  <Route path="/ndt-training-harrisburg" element={<LazyRoute Component={NDTTrainingHarrisburg} />} />
                  <Route path="/ndt-training-amarillo" element={<LazyRoute Component={NDTTrainingAmarillo} />} />
                  <Route path="/ndt-training-palmdale" element={<LazyRoute Component={NDTTrainingPalmdale} />} />
                  <Route path="/ndt-training-cedar-rapids" element={<LazyRoute Component={NDTTrainingCedarRapids} />} />
                  <Route path="/ndt-training-green-bay" element={<LazyRoute Component={NDTTrainingGreenBay} />} />
                  <Route path="/ndt-training-pueblo" element={<LazyRoute Component={NDTTrainingPueblo} />} />
                  <Route path="/ndt-training-lima-ohio" element={<LazyRoute Component={NDTTrainingLimaOhio} />} />
                  <Route path="/ndt-training-joliet" element={<LazyRoute Component={NDTTrainingJoliet} />} />
                  <Route path="/ndt-training-rockford" element={<LazyRoute Component={NDTTrainingRockford} />} />
                  <Route path="/ndt-training-sacramento" element={<LazyRoute Component={NDTTrainingSacramento} />} />
                  <Route path="/ndt-training-long-beach" element={<LazyRoute Component={NDTTrainingLongBeach} />} />
                  <Route path="/ndt-training-bakersfield" element={<LazyRoute Component={NDTTrainingBakersfield} />} />
                  <Route path="/ndt-training-tucson" element={<LazyRoute Component={NDTTrainingTucson} />} />
                  <Route path="/ndt-training-reno" element={<LazyRoute Component={NDTTrainingReno} />} />
                  <Route path="/ndt-training-colorado-springs" element={<LazyRoute Component={NDTTrainingColoradoSprings} />} />
                  <Route path="/ndt-training-spokane" element={<LazyRoute Component={NDTTrainingSpokane} />} />
                  <Route path="/ndt-training-tacoma" element={<LazyRoute Component={NDTTrainingTacoma} />} />
                  <Route path="/ndt-training-ogden" element={<LazyRoute Component={NDTTrainingOgden} />} />
                  <Route path="/ndt-training-farmington" element={<LazyRoute Component={NDTTrainingFarmington} />} />
                  <Route path="/ndt-training-hobbs" element={<LazyRoute Component={NDTTrainingHobbs} />} />
                  <Route path="/ndt-training-casper" element={<LazyRoute Component={NDTTrainingCasper} />} />
                  <Route path="/ndt-training-fairbanks" element={<LazyRoute Component={NDTTrainingFairbanks} />} />
                  <Route path="/ndt-training-lafayette" element={<LazyRoute Component={NDTTrainingLafayette} />} />
                  <Route path="/ndt-training-houma" element={<LazyRoute Component={NDTTrainingHouma} />} />
                  <Route path="/ndt-training-shreveport" element={<LazyRoute Component={NDTTrainingShreveport} />} />
                  <Route path="/ndt-training-freeport" element={<LazyRoute Component={NDTTrainingFreeport} />} />
                  <Route path="/ndt-training-brownsville" element={<LazyRoute Component={NDTTrainingBrownsville} />} />
                  <Route path="/ndt-training-birmingham" element={<LazyRoute Component={NDTTrainingBirmingham} />} />
                  <Route path="/ndt-training-memphis" element={<LazyRoute Component={NDTTrainingMemphis} />} />
                  <Route path="/ndt-training-louisville" element={<LazyRoute Component={NDTTrainingLouisville} />} />
                  <Route path="/ndt-training-knoxville" element={<LazyRoute Component={NDTTrainingKnoxville} />} />
                  <Route path="/ndt-training-chattanooga" element={<LazyRoute Component={NDTTrainingChattanooga} />} />
                  <Route path="/ndt-training-greenville-south-carolina" element={<LazyRoute Component={NDTTrainingGreenvilleSouthCarolina} />} />
                  <Route path="/ndt-training-raleigh" element={<LazyRoute Component={NDTTrainingRaleigh} />} />
                  <Route path="/ndt-training-wilmington-north-carolina" element={<LazyRoute Component={NDTTrainingWilmingtonNorthCarolina} />} />
                  <Route path="/ndt-training-richmond" element={<LazyRoute Component={NDTTrainingRichmond} />} />
                  <Route path="/ndt-training-lynchburg" element={<LazyRoute Component={NDTTrainingLynchburg} />} />
                  <Route path="/ndt-training-portsmouth-new-hampshire" element={<LazyRoute Component={NDTTrainingPortsmouthNewHampshire} />} />
                  <Route path="/ndt-training-albany" element={<LazyRoute Component={NDTTrainingAlbany} />} />
                  <Route path="/ndt-training-erie" element={<LazyRoute Component={NDTTrainingErie} />} />
                  <Route path="/ndt-training-allentown" element={<LazyRoute Component={NDTTrainingAllentown} />} />
                  <Route path="/ndt-training-toledo" element={<LazyRoute Component={NDTTrainingToledo} />} />
                  <Route path="/ndt-training-dayton" element={<LazyRoute Component={NDTTrainingDayton} />} />
                  <Route path="/ndt-training-grand-rapids" element={<LazyRoute Component={NDTTrainingGrandRapids} />} />
                  <Route path="/ndt-training-peoria" element={<LazyRoute Component={NDTTrainingPeoria} />} />
                  <Route path="/ndt-training-toronto" element={<LazyRoute Component={NDTTrainingToronto} />} />
                  <Route path="/ndt-training-hamilton-ontario" element={<LazyRoute Component={NDTTrainingHamiltonOntario} />} />
                  <Route path="/ndt-training-sudbury" element={<LazyRoute Component={NDTTrainingSudbury} />} />
                  <Route path="/ndt-training-regina" element={<LazyRoute Component={NDTTrainingRegina} />} />
                  <Route path="/ndt-training-saskatoon" element={<LazyRoute Component={NDTTrainingSaskatoon} />} />
                  <Route path="/ndt-training-red-deer" element={<LazyRoute Component={NDTTrainingRedDeer} />} />
                  <Route path="/ndt-training-grande-prairie" element={<LazyRoute Component={NDTTrainingGrandePrairie} />} />
                  <Route path="/ndt-training-kitimat" element={<LazyRoute Component={NDTTrainingKitimat} />} />
                  <Route path="/ndt-training-oak-ridge" element={<LazyRoute Component={NDTTrainingOakRidge} />} />
                  <Route path="/ndt-training-richland" element={<LazyRoute Component={NDTTrainingRichland} />} />
                  <Route path="/ndt-training-idaho-falls" element={<LazyRoute Component={NDTTrainingIdahoFalls} />} />
                  <Route path="/ndt-training-texas-city" element={<LazyRoute Component={NDTTrainingTexasCity} />} />
                  <Route path="/ndt-training-san-antonio" element={<LazyRoute Component={NDTTrainingSanAntonio} />} />
                  <Route path="/ndt-training-billings" element={<LazyRoute Component={NDTTrainingBillings} />} />
                  <Route path="/ndt-training-williston" element={<LazyRoute Component={NDTTrainingWilliston} />} />
                  <Route path="/ndt-training-pascagoula" element={<LazyRoute Component={NDTTrainingPascagoula} />} />
                  <Route path="/ndt-training-groton" element={<LazyRoute Component={NDTTrainingGroton} />} />
                  <Route path="/ndt-training-bath-maine" element={<LazyRoute Component={NDTTrainingBathMaine} />} />
                  {/* === Training state-level expansion 2026-08-11 — 13 zero-presence states === */}
                  <Route path="/ndt-training-arkansas" element={<LazyRoute Component={NDTTrainingArkansas} />} />
                  <Route path="/ndt-training-delaware" element={<LazyRoute Component={NDTTrainingDelaware} />} />
                  <Route path="/ndt-training-hawaii" element={<LazyRoute Component={NDTTrainingHawaii} />} />
                  <Route path="/ndt-training-idaho" element={<LazyRoute Component={NDTTrainingIdaho} />} />
                  <Route path="/ndt-training-iowa" element={<LazyRoute Component={NDTTrainingIowa} />} />
                  <Route path="/ndt-training-nebraska" element={<LazyRoute Component={NDTTrainingNebraska} />} />
                  <Route path="/ndt-training-nevada" element={<LazyRoute Component={NDTTrainingNevada} />} />
                  <Route path="/ndt-training-new-hampshire" element={<LazyRoute Component={NDTTrainingNewHampshire} />} />
                  <Route path="/ndt-training-new-mexico" element={<LazyRoute Component={NDTTrainingNewMexico} />} />
                  <Route path="/ndt-training-rhode-island" element={<LazyRoute Component={NDTTrainingRhodeIsland} />} />
                  <Route path="/ndt-training-south-dakota" element={<LazyRoute Component={NDTTrainingSouthDakota} />} />
                  <Route path="/ndt-training-vermont" element={<LazyRoute Component={NDTTrainingVermont} />} />
                  <Route path="/ndt-training-west-virginia" element={<LazyRoute Component={NDTTrainingWestVirginia} />} />
                  <Route path="/corporate-training/hydrogen-economy" element={<LazyRoute Component={CorporateTrainingHydrogenEconomy} />} />
                  <Route path="/corporate-training/ammonia-plants" element={<LazyRoute Component={CorporateTrainingAmmoniaPlants} />} />
                  <Route path="/corporate-training/battery-manufacturing" element={<LazyRoute Component={CorporateTrainingBatteryManufacturing} />} />
                  <Route path="/corporate-training/data-centers" element={<LazyRoute Component={CorporateTrainingDataCenters} />} />
                  <Route path="/corporate-training/rail-infrastructure" element={<LazyRoute Component={CorporateTrainingRailInfrastructure} />} />
                  {/* === /Training day-2 expansion 2026-05-25 === */}
                  <Route path="/asnt-level-iii-training" element={<LazyRoute Component={AsntLevelIiiTraining} />} />
                  {/* 2026-09-29 training-gap pages — data: src/data/training-gap-pages.json */}
                  <Route path="/asnt-level-iii-basic-exam-prep" element={<LazyRoute Component={TrainingGapPage} />} />
                  <Route path="/asnt-level-iii-ut-exam-prep" element={<LazyRoute Component={TrainingGapPage} />} />
                  <Route path="/asnt-level-iii-rt-exam-prep" element={<LazyRoute Component={TrainingGapPage} />} />
                  <Route path="/asnt-level-iii-mt-exam-prep" element={<LazyRoute Component={TrainingGapPage} />} />
                  <Route path="/asnt-level-iii-pt-exam-prep" element={<LazyRoute Component={TrainingGapPage} />} />
                  <Route path="/asnt-level-iii-vt-exam-prep" element={<LazyRoute Component={TrainingGapPage} />} />
                  <Route path="/asnt-level-iii-et-exam-prep" element={<LazyRoute Component={TrainingGapPage} />} />
                  <Route path="/asnt-ndt-level-ii-exam-prep" element={<LazyRoute Component={TrainingGapPage} />} />
                  <Route path="/ndt-practice-tests" element={<LazyRoute Component={NdtPracticeTests} />} />
                  <Route path="/ndt-training-faq" element={<LazyRoute Component={NdtTrainingFaq} />} />
                  <Route path="/snt-tc-1a-eligibility" element={<LazyRoute Component={SntTc1aEligibility} />} />
                  <Route path="/can-you-get-ndt-certified-online" element={<LazyRoute Component={TrainingGapPage} />} />
                  <Route path="/ndt-level-1-training" element={<LazyRoute Component={NdtLevel1Training} />} />
                  <Route path="/ndt-level-2-training" element={<LazyRoute Component={NdtLevel2Training} />} />
                  <Route path="/phased-array-training" element={<LazyRoute Component={PhasedArrayTraining} />} />
                  <Route path="/oil-gas-ndt-services" element={<LazyRoute Component={OilGasNdtServices} />} />
                  <Route path="/aerospace-ndt-services" element={<LazyRoute Component={AerospaceNdtServices} />} />
                  <Route path="/power-generation-ndt-services" element={<LazyRoute Component={PowerGenerationNdtServices} />} />
                  <Route path="/petrochemical-ndt-services" element={<LazyRoute Component={PetrochemicalNdtServices} />} />
                  <Route path="/pipeline-inspection-services" element={<LazyRoute Component={PipelineInspectionServices} />} />
                  <Route path="/marine-offshore-ndt-services" element={<LazyRoute Component={MarineOffshoreNdtServices} />} />
                  <Route path="/nuclear-ndt-services" element={<LazyRoute Component={NuclearNdtServices} />} />
                  <Route path="/construction-ndt-services" element={<LazyRoute Component={ConstructionNdtServices} />} />
                  <Route path="/ndt-erp-software-comparison" element={<LazyRoute Component={NdtErpSoftwareComparison} />} />
                  <Route path="/digital-twin-ndt-software" element={<LazyRoute Component={DigitalTwinNdtSoftware} />} />
                  <Route path="/ndt-software-features" element={<LazyRoute Component={NdtSoftwareFeatures} />} />
                  <Route path="/ndt-data-management" element={<LazyRoute Component={NdtDataManagement} />} />
                  <Route path="/ndt-erp-vs-generic-erp" element={<LazyRoute Component={NdtErpVsGenericErp} />} />
                  <Route path="/compare/atlantis-erp-vs-floodlight" element={<LazyRoute Component={CompareAtlantisErpVsFloodlight} />} />
                  <Route path="/ndt-erp-integration-matrix" element={<LazyRoute Component={NdtErpIntegrationMatrix} />} />
                  <Route path="/ndt-erp-roi-calculator" element={<LazyRoute Component={NdtErpRoiCalculator} />} />
                  <Route path="/ndt-erp-implementation-timeline" element={<LazyRoute Component={NdtErpImplementationTimeline} />} />
                  {/* === Digital Twin NDT content cluster (2026) === */}
                  <Route path="/digital-twins-ndt-guide-2026" element={<LazyRoute Component={DigitalTwinsNdtGuide2026} />} />
                  <Route path="/digital-twin-vs-3d-model-ndt" element={<LazyRoute Component={DigitalTwinVs3dModel} />} />
                  <Route path="/digital-twin-roi-calculator" element={<LazyRoute Component={DigitalTwinRoiCalculator} />} />
                  <Route path="/digital-twin-readiness-quiz" element={<LazyRoute Component={DigitalTwinReadinessQuiz} />} />
                  <Route path="/digital-twin-vendor-comparison" element={<LazyRoute Component={DigitalTwinVendorComparison} />} />
                  <Route path="/digital-twin-api-510-570-580-mapping" element={<LazyRoute Component={DigitalTwinApiMapping} />} />
                  {/* === DYNAMIC PROGRAMMATIC SEO ROUTES (1,120+ pages) === */}
                  {/* Advanced NDT Methods + Location: PAUT, TOFD, Guided Wave, AE, MFL × 100 cities */}
                  <Route path="/services/:slug" element={<LazyRoute Component={AdvancedMethodLocationPage} />} />
                  {/* Industry-Specific NDT + Location: Oil&Gas, Aerospace, etc. × 40 cities */}
                  <Route path="/industry/:slug" element={<LazyRoute Component={IndustryLocationPage} />} />
                  {/* Inspection Services + Location: Weld, Tank, Pipeline, Corrosion × 50 cities */}
                  {/* 2026-10-19 NDT Level III consulting topic pages */}
                  <Route path="/consulting/ndt-audit-consulting" element={<LazyRoute Component={ConsultingSection} />} />
                  <Route path="/consulting/subcontractor-approval-audits" element={<LazyRoute Component={ConsultingSection} />} />
                  <Route path="/consulting/snt-tc-1a-training-program-setup" element={<LazyRoute Component={ConsultingSection} />} />
                  <Route path="/consulting/ndt-documentation-requirements" element={<LazyRoute Component={ConsultingSection} />} />
                  <Route path="/consulting/ndt-regulatory-compliance" element={<LazyRoute Component={ConsultingSection} />} />
                  <Route path="/consulting/iso-9001-17020-17025-ndt" element={<LazyRoute Component={ConsultingSection} />} />
                  {/* 2026-10-18 inspection section — static routes outrank /inspection/:slug */}
                  <Route path="/maritime" element={<LazyRoute Component={MaritimeSection} />} />
                  <Route path="/maritime/:slug" element={<LazyRoute Component={MaritimeSection} />} />
                  <Route path="/maritime/:slug/:service" element={<LazyRoute Component={MaritimeSection} />} />
                  <Route path="/inspection" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/advanced-ndt" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/conventional-ndt" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/asset-integrity-services" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/risk-based-inspection" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/risk-based-inspection/:slug" element={<LazyRoute Component={RbiSection} />} /> {/* 2026-11-23 RBI section (src/pages/RbiSection.tsx) */}
                  <Route path="/inspection/technical-staffing-services" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/commissioning" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/turnarounds-shutdowns" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/advanced-ndt/automated-ultrasonic-testing" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/advanced-ndt/iris-tube-inspection" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/advanced-ndt/acfm-inspection" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/advanced-ndt/mfl-tank-floor-inspection" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/advanced-ndt/digital-radiography" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/advanced-ndt/pulsed-eddy-current" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/advanced-ndt/infrared-thermography" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/advanced-ndt/laser-shearography" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/conventional-ndt/hardness-testing" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/conventional-ndt/positive-material-identification" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/conventional-ndt/ferrite-testing" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/conventional-ndt/holiday-testing" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/ndt-inspection-services/conventional-ndt/leak-testing" element={<LazyRoute Component={InspectionSection} />} />
                  <Route path="/inspection/:slug" element={<LazyRoute Component={InspectionServiceLocationPage} />} />
                  {/* Certification Training + Location: API 510/570/653, ASNT, CWI × 20 cities */}
                  <Route path="/training/:slug" element={<LazyRoute Component={CertTrainingLocationPage} />} />
                  {/* Corporate NDT Training hub + per-city subpages (60+ cities) */}
                  <Route path="/corporate-ndt-training" element={<LazyRoute Component={CorporateNDTTraining} />} />
                  <Route path="/corporate-ndt-training/:slug" element={<LazyRoute Component={DynamicCorporateTrainingRoute} />} />
                  {/* Method + Training Pillar Hubs — head-term pillar pages */}
                  <Route path="/ndt-training" element={<LazyRoute Component={NDTTrainingHub} />} />
                  <Route path="/ultrasonic-testing" element={<LazyRoute Component={UltrasonicTestingHub} />} />
                  <Route path="/magnetic-particle-testing" element={<LazyRoute Component={MagneticParticleTestingHub} />} />
                  <Route path="/radiographic-testing" element={<LazyRoute Component={RadiographicTestingHub} />} />
                  <Route path="/eddy-current-testing" element={<LazyRoute Component={EddyCurrentTestingHub} />} />
                  {/* === CORPORATE TRAINING VERTICALS 2026-05-09 === */}
                  <Route path="/corporate-training/oil-gas" element={<LazyRoute Component={CorporateTrainingOilGas} />} />
                  <Route path="/corporate-training/aerospace" element={<LazyRoute Component={CorporateTrainingAerospace} />} />
                  <Route path="/corporate-training/nuclear" element={<LazyRoute Component={CorporateTrainingNuclear} />} />
                  <Route path="/corporate-training/marine" element={<LazyRoute Component={CorporateTrainingMarine} />} />
                  <Route path="/corporate-training/renewable-energy" element={<LazyRoute Component={CorporateTrainingRenewableEnergy} />} />
                  <Route path="/corporate-training/petrochemical" element={<LazyRoute Component={CorporateTrainingPetrochemical} />} />
                  <Route path="/corporate-training/power-generation" element={<LazyRoute Component={CorporateTrainingPowerGeneration} />} />
                  <Route path="/corporate-training/fabrication" element={<LazyRoute Component={CorporateTrainingFabrication} />} />
                  <Route path="/corporate-training/maritime" element={<LazyRoute Component={CorporateTrainingMaritime} />} />
                  <Route path="/corporate-training/defense" element={<LazyRoute Component={CorporateTrainingDefense} />} />
                  {/* === ERP/DT PRODUCT HUB 2026-05-09 === */}
                  <Route path="/compare/atlantis-dt-vs-aveva-pi-system" element={<LazyRoute Component={CompareAtlantisDtVsAvevaPiSystem} />} />
                  <Route path="/compare/atlantis-dt-vs-osisoft-pi" element={<LazyRoute Component={CompareAtlantisDtVsOsisoftPi} />} />
                  <Route path="/compare/atlantis-dt-vs-hexagon-eam" element={<LazyRoute Component={CompareAtlantisDtVsHexagonEam} />} />
                  <Route path="/compare/atlantis-dt-vs-siemens-mindsphere" element={<LazyRoute Component={CompareAtlantisDtVsSiemensMindsphere} />} />
                  <Route path="/compare/atlantis-dt-vs-ge-predix" element={<LazyRoute Component={CompareAtlantisDtVsGePredix} />} />
                  <Route path="/compare/atlantis-dt-vs-ibm-maximo" element={<LazyRoute Component={CompareAtlantisDtVsIbmMaximo} />} />
                  <Route path="/compare/atlantis-dt-vs-bentley-itwin" element={<LazyRoute Component={CompareAtlantisDtVsBentleyItwin} />} />
                  <Route path="/compare/atlantis-dt-vs-aspen-mtell" element={<LazyRoute Component={CompareAtlantisDtVsAspenMtell} />} />
                  <Route path="/integrations/sap-pm" element={<LazyRoute Component={IntegrationSapPm} />} />
                  <Route path="/integrations/ibm-maximo" element={<LazyRoute Component={IntegrationIbmMaximo} />} />
                  <Route path="/integrations/meridium-apm" element={<LazyRoute Component={IntegrationMeridiumApm} />} />
                  <Route path="/integrations/aspen-mtell" element={<LazyRoute Component={IntegrationAspenMtell} />} />
                  <Route path="/integrations/ge-vernova-apm" element={<LazyRoute Component={IntegrationGeVernovaApm} />} />
                  <Route path="/integrations/oracle-erp-cloud" element={<LazyRoute Component={IntegrationOracleErpCloud} />} />
                  {/* === software-assets 2026-09-29 === */}
                  <Route path="/integrations" element={<LazyRoute Component={SaIntegrationGuide} />} />
                  <Route path="/integrations/quickbooks" element={<LazyRoute Component={SaIntegrationGuide} componentProps={{ slug: "quickbooks" }} />} />
                  <Route path="/integrations/netsuite" element={<LazyRoute Component={SaIntegrationGuide} componentProps={{ slug: "netsuite" }} />} />
                  <Route path="/integrations/microsoft-dynamics-365" element={<LazyRoute Component={SaIntegrationGuide} componentProps={{ slug: "microsoft-dynamics-365" }} />} />
                  <Route path="/ndt-report-templates" element={<LazyRoute Component={SaReportTemplatesHub} />} />
                  <Route path="/ndt-report-templates/ut-weld-inspection-report" element={<LazyRoute Component={SaReportTemplatePage} componentProps={{ slug: "ut-weld-inspection-report" }} />} />
                  <Route path="/ndt-report-templates/ut-thickness-survey-report" element={<LazyRoute Component={SaReportTemplatePage} componentProps={{ slug: "ut-thickness-survey-report" }} />} />
                  <Route path="/ndt-report-templates/pt-liquid-penetrant-report" element={<LazyRoute Component={SaReportTemplatePage} componentProps={{ slug: "pt-liquid-penetrant-report" }} />} />
                  <Route path="/ndt-report-templates/mt-magnetic-particle-report" element={<LazyRoute Component={SaReportTemplatePage} componentProps={{ slug: "mt-magnetic-particle-report" }} />} />
                  <Route path="/ndt-report-templates/rt-radiography-report" element={<LazyRoute Component={SaReportTemplatePage} componentProps={{ slug: "rt-radiography-report" }} />} />
                  <Route path="/ndt-report-templates/vt-visual-inspection-report" element={<LazyRoute Component={SaReportTemplatePage} componentProps={{ slug: "vt-visual-inspection-report" }} />} />
                  <Route path="/ndt-report-templates/paut-phased-array-report" element={<LazyRoute Component={SaReportTemplatePage} componentProps={{ slug: "paut-phased-array-report" }} />} />
                  <Route path="/ndt-report-templates/tofd-report" element={<LazyRoute Component={SaReportTemplatePage} componentProps={{ slug: "tofd-report" }} />} />
                  <Route path="/digital-twins/refinery" element={<LazyRoute Component={DtUseCaseRefinery} />} />
                  <Route path="/digital-twins/fpso" element={<LazyRoute Component={DtUseCaseFpso} />} />
                  <Route path="/digital-twins/storage-tank" element={<LazyRoute Component={DtUseCaseStorageTank} />} />
                  <Route path="/digital-twins/pipeline" element={<LazyRoute Component={DtUseCasePipeline} />} />
                  <Route path="/digital-twins/nuclear-plant" element={<LazyRoute Component={DtUseCaseNuclearPlant} />} />
                  <Route path="/digital-twins/wind-farm" element={<LazyRoute Component={DtUseCaseWindFarm} />} />
                  <Route path="/digital-twins/offshore-platform" element={<LazyRoute Component={DtUseCaseOffshorePlatform} />} />
                  <Route path="/digital-twins/petrochemical-complex" element={<LazyRoute Component={DtUseCasePetrochemicalComplex} />} />
                  <Route path="/digital-twins/heat-exchanger" element={<LazyRoute Component={DtUseCaseHeatExchanger} />} />
                  <Route path="/digital-twins/pressure-vessel" element={<LazyRoute Component={DtUseCasePressureVessel} />} />
                  <Route path="/digital-twins/subsea" element={<LazyRoute Component={DtUseCaseSubsea} />} />
                  <Route path="/digital-twins/data-center" element={<LazyRoute Component={DtUseCaseDataCenter} />} />
                  {/* === DT day-1 expansion 2026-05-24 === */}
                  <Route path="/digital-twin-riyadh" element={<LazyRoute Component={DigitalTwinRiyadh} />} />
                  <Route path="/digital-twin-pune" element={<LazyRoute Component={DigitalTwinPune} />} />
                  <Route path="/digital-twin-vadodara" element={<LazyRoute Component={DigitalTwinVadodara} />} />
                  <Route path="/digital-twin-surat" element={<LazyRoute Component={DigitalTwinSurat} />} />
                  <Route path="/digital-twin-ras-tanura" element={<LazyRoute Component={DigitalTwinRasTanura} />} />
                  <Route path="/digital-twin-ruwais" element={<LazyRoute Component={DigitalTwinRuwais} />} />
                  <Route path="/digital-twin-jebel-ali" element={<LazyRoute Component={DigitalTwinJebelAli} />} />
                  <Route path="/digital-twin-pengerang" element={<LazyRoute Component={DigitalTwinPengerang} />} />
                  <Route path="/digital-twins/lng-terminal" element={<LazyRoute Component={DtUseCaseLngTerminal} />} />
                  <Route path="/digital-twins/hydrogen-electrolyzer" element={<LazyRoute Component={DtUseCaseHydrogenElectrolyzer} />} />
                  <Route path="/digital-twins/ammonia-plant" element={<LazyRoute Component={DtUseCaseAmmoniaPlant} />} />
                  <Route path="/digital-twins/battery-storage" element={<LazyRoute Component={DtUseCaseBatteryStorage} />} />
                  <Route path="/digital-twins/solar-farm" element={<LazyRoute Component={DtUseCaseSolarFarm} />} />
                  <Route path="/compare/atlantis-dt-vs-cognite-data-fusion" element={<LazyRoute Component={CompareAtlantisDtVsCogniteDataFusion} />} />
                  <Route path="/compare/atlantis-dt-vs-ptc-thingworx" element={<LazyRoute Component={CompareAtlantisDtVsPtcThingworx} />} />
                  <Route path="/compare/atlantis-dt-vs-microsoft-azure-digital-twins" element={<LazyRoute Component={CompareAtlantisDtVsMicrosoftAzureDigitalTwins} />} />
                  {/* === END DT day-1 expansion 2026-05-24 === */}
                  {/* === DT day-2 expansion 2026-05-25 === */}
                  {/* 12 use-case x city combo pages */}
                  <Route path="/digital-twins/refinery-houston" element={<LazyRoute Component={DtComboRefineryHouston} />} />
                  <Route path="/digital-twins/refinery-jamnagar" element={<LazyRoute Component={DtComboRefineryJamnagar} />} />
                  <Route path="/digital-twins/refinery-rotterdam" element={<LazyRoute Component={DtComboRefineryRotterdam} />} />
                  <Route path="/digital-twins/lng-terminal-doha" element={<LazyRoute Component={DtComboLngTerminalDoha} />} />
                  <Route path="/digital-twins/lng-terminal-pengerang" element={<LazyRoute Component={DtComboLngTerminalPengerang} />} />
                  <Route path="/digital-twins/pipeline-calgary" element={<LazyRoute Component={DtComboPipelineCalgary} />} />
                  <Route path="/digital-twins/offshore-platform-aberdeen" element={<LazyRoute Component={DtComboOffshorePlatformAberdeen} />} />
                  <Route path="/digital-twins/offshore-platform-stavanger" element={<LazyRoute Component={DtComboOffshorePlatformStavanger} />} />
                  <Route path="/digital-twins/petrochemical-jubail" element={<LazyRoute Component={DtComboPetrochemicalJubail} />} />
                  <Route path="/digital-twins/nuclear-plant-toronto" element={<LazyRoute Component={DtComboNuclearPlantToronto} />} />
                  <Route path="/digital-twins/storage-tank-cushing" element={<LazyRoute Component={DtComboStorageTankCushing} />} />
                  <Route path="/digital-twins/data-center-singapore" element={<LazyRoute Component={DtComboDataCenterSingapore} />} />
                  {/* 1 new DT city page (others already wired) */}
                  <Route path="/digital-twin-khobar" element={<LazyRoute Component={DigitalTwinKhobar} />} />
                  {/* 4 DT tech-comparison pages */}
                  <Route path="/compare/digital-twin-vs-bim" element={<LazyRoute Component={CompareDigitalTwinVsBim} />} />
                  <Route path="/compare/digital-twin-vs-3d-cad" element={<LazyRoute Component={CompareDigitalTwinVs3dCad} />} />
                  <Route path="/compare/digital-twin-vs-iot-dashboard" element={<LazyRoute Component={CompareDigitalTwinVsIotDashboard} />} />
                  <Route path="/compare/digital-twin-vs-cmms" element={<LazyRoute Component={CompareDigitalTwinVsCmms} />} />
                  {/* === END DT day-2 expansion 2026-05-25 === */}
                     <Route path="/3d-scanning-services" element={<LazyRoute Component={ThreeDScanning} />} />
                     {/* === ERP Track A business resources 2026-07-30 === */}
                     <Route path="/resources/business-software-evaluation-checklist" element={<LazyRoute Component={ResBusinessSoftwareEvaluationChecklist} />} />
                     <Route path="/resources/ndt-software-buyer-checklist" element={<LazyRoute Component={ResNdtSoftwareBuyerChecklist} />} />
                     <Route path="/resources/spreadsheet-to-system-migration-plan" element={<LazyRoute Component={ResSpreadsheetToSystemMigrationPlan} />} />
                     <Route path="/resources/qualification-and-calibration-register" element={<LazyRoute Component={ResQualificationAndCalibrationRegister} />} />
                     <Route path="/resources/contract-margin-worksheet" element={<LazyRoute Component={ResContractMarginWorksheet} />} />
                     <Route path="/resources/client-audit-evidence-pack-checklist" element={<LazyRoute Component={ResClientAuditEvidencePackChecklist} />} />
                     {/* === Phase 4 BOFU buyer posts 2026-07-27 === */}
                     <Route path="/blog/tracking-asnt-certification-expiry-at-scale" element={<LazyRoute Component={BofuTrackingAsntCertificationExpiryAtScale} />} />
                     <Route path="/blog/calibration-compliance-iso-17025-inspection-labs" element={<LazyRoute Component={BofuCalibrationComplianceIso17025InspectionLabs} />} />
                     <Route path="/blog/passing-an-api-653-client-audit-evidence-pack" element={<LazyRoute Component={BofuPassingAnApi653ClientAuditEvidencePack} />} />
                     <Route path="/blog/multi-crew-inspection-scheduling-without-double-booking" element={<LazyRoute Component={BofuMultiCrewInspectionSchedulingWithoutDoubleBooking} />} />
                     <Route path="/blog/what-to-look-for-in-ndt-reporting-software" element={<LazyRoute Component={BofuWhatToLookForInNdtReportingSoftware} />} />
                     <Route path="/blog/replacing-spreadsheets-in-an-inspection-business" element={<LazyRoute Component={BofuReplacingSpreadsheetsInAnInspectionBusiness} />} />
                     <Route path="/blog/inspection-job-costing-why-contracts-look-profitable" element={<LazyRoute Component={BofuInspectionJobCostingWhyContractsLookProfitable} />} />
                     <Route path="/blog/offline-field-data-capture-for-inspection-crews" element={<LazyRoute Component={BofuOfflineFieldDataCaptureForInspectionCrews} />} />
                     <Route path="/blog/document-control-for-ndt-procedures-and-written-practices" element={<LazyRoute Component={BofuDocumentControlForNdtProceduresAndWrittenPractices} />} />
                     <Route path="/blog/building-a-cml-register-that-survives-ten-years" element={<LazyRoute Component={BofuBuildingACmlRegisterThatSurvivesTenYears} />} />
                     <Route path="/blog/cmms-vs-eam-vs-inspection-management-software" element={<LazyRoute Component={BofuCmmsVsEamVsInspectionManagementSoftware} />} />
                     <Route path="/blog/operator-pre-mobilisation-checks-what-they-ask-for" element={<LazyRoute Component={BofuOperatorPreMobilisationChecksWhatTheyAskFor} />} />
                     <Route path="/blog/proving-rbi-inspection-intervals-to-a-regulator" element={<LazyRoute Component={BofuProvingRbiInspectionIntervalsToARegulator} />} />
                     {/* === Phase 2 competitor-comparison expansion 2026-07-27 === */}
                     <Route path="/compare/atlantis-dt-vs-antea-ims" element={<LazyRoute Component={AtlantisDtVsAnteaIms} />} />
                     <Route path="/compare/atlantis-dt-vs-cenosco-ims" element={<LazyRoute Component={AtlantisDtVsCenoscoIms} />} />
                     <Route path="/compare/atlantis-dt-vs-metegrity-visions" element={<LazyRoute Component={AtlantisDtVsMetegrityVisions} />} />
                     <Route path="/compare/atlantis-dt-vs-sphera-asset-integrity" element={<LazyRoute Component={AtlantisDtVsSpheraAssetIntegrity} />} />
                     <Route path="/compare/atlantis-dt-vs-sap-apm" element={<LazyRoute Component={AtlantisDtVsSapApm} />} />
                     {/* === Phase 1 buyer-intent money pages 2026-07-27 === */}
                     <Route path="/ndt-inspection-software" element={<LazyRoute Component={NdtInspectionSoftware} />} />
                     <Route path="/inspection-management-software" element={<LazyRoute Component={InspectionManagementSoftware} />} />
                     <Route path="/asset-integrity-management-software" element={<LazyRoute Component={AssetIntegrityManagementSoftware} />} />
                     <Route path="/erp-oil-gas-malaysia" element={<LazyRoute Component={ErpOilGasMalaysia} />} />
                     <Route path="/erp-construction-singapore" element={<LazyRoute Component={ErpConstructionSingapore} />} />
                     {(geoHubIndex as { path: string }[]).map((h) => <Route key={h.path} path={h.path} element={<LazyRoute Component={GeoHubRoute} />} />)}
                     <Route path="/404" element={<LazyRoute Component={NotFound} />} />
                     <Route path="*" element={<LazyRoute Component={DynamicCityRoute} />} />
                  </Routes>
); }
