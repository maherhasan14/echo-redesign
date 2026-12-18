const documents = [
  {
    "name": "INTERIOR PUTTY",
    "url": "https://echo-paints.com/admin/all/uploads/1795522174-mediaINTERIOR%20PUTTY%20.pdf",
    "type": "PDF"
  },
  {
    "name": "COARSE PUTTY",
    "url": "https://echo-paints.com/admin/all/uploads/1795522084-mediaCOARSE_PUTTY.pdf",
    "type": "PDF"
  },
  {
    "name": "EXTERIOR PUTTY",
    "url": "https://echo-paints.com/admin/all/uploads/1795522143-mediaECHO_EXTERIOR_PUTTY.pdf",
    "type": "PDF"
  },
  {
    "name": "JOINT FILLER",
    "url": "https://echo-paints.com/admin/all/uploads/1795522277-mediaECHO_ACRYLIC_FILLER.pdf",
    "type": "PDF"
  },
  {
    "name": "SPECIAL PUTTY",
    "url": "https://echo-paints.com/admin/all/uploads/1795522201-mediaSPECIAL_PUTTY.pdf",
    "type": "PDF"
  },
  {
    "name": "EPOXY PUTTY",
    "url": "https://echo-paints.com/admin/all/uploads/1795522120-mediaEPOXY_PUTTY.pdf",
    "type": "PDF"
  },
  {
    "name": "Latex Sealer ( Transparent )",
    "url": "https://echo-paints.com/admin/all/uploads/1795522688-mediaLATEX_SEALER_Transparent.pdf",
    "type": "PDF"
  },
  {
    "name": "Primer Sealer ( White )",
    "url": "https://echo-paints.com/admin/all/uploads/1795522707-mediaPRIMER_SEALER_WHITE.pdf",
    "type": "PDF"
  },
  {
    "name": "Exterior Primer Sealer",
    "url": "https://echo-paints.com/admin/all/uploads/1795522672-mediaECHO_EXTERIOR_PRIMER.pdf",
    "type": "PDF"
  },
  {
    "name": "Red Oxide Primer",
    "url": "https://echo-paints.com/admin/all/uploads/1795522721-mediaECHO_RED_OXIDE_PRIMER.pdf",
    "type": "PDF"
  },
  {
    "name": "ZINC PHOSPHATE PRIMER",
    "url": "https://echo-paints.com/admin/all/uploads/1795522769-mediaECHO_ZINC_PHOSPHATE_PRIMER.pdf",
    "type": "PDF"
  },
  {
    "name": "Zinc Chromate Primer",
    "url": "https://echo-paints.com/admin/all/uploads/1795522741-mediaECHO_ZINC_CHROMATE_PRIMER.pdf",
    "type": "PDF"
  },
  {
    "name": "Interior Emulsion (High Tone)",
    "url": "https://echo-paints.com/admin/all/uploads/1795524366-mediaECHO_CLASSIC_EMULSION_HIGH_TONE.pdf",
    "type": "PDF"
  },
  {
    "name": "WATER COAT EMULSION",
    "url": "https://echo-paints.com/admin/all/uploads/1795524564-mediaECHO_WATER_COAT_EMULSION.pdf",
    "type": "PDF"
  },
  {
    "name": "Gloss Emulsion(Water Coat Super)",
    "url": "https://echo-paints.com/admin/all/uploads/1795524317-mediaECHO_GLOSS_EMULSION_WATER_COAT.pdf",
    "type": "PDF"
  },
  {
    "name": "Echo Vinyl Silk",
    "url": "https://echo-paints.com/admin/all/uploads/1795523646-mediaECHO_CLASSIC_VINYL_SILK.pdf",
    "type": "PDF"
  },
  {
    "name": "Exterior Emulsion(Exterior Water Coat)",
    "url": "https://echo-paints.com/admin/all/uploads/1795523667-mediaECHO_EXTERIOR_EMULSION_PAINT.pdf",
    "type": "PDF"
  },
  {
    "name": "Undercoat",
    "url": "https://echo-paints.com/admin/all/uploads/1795522491-mediaECHO_UNDERCOAT.pdf",
    "type": "PDF"
  },
  {
    "name": "Gloss Enamel",
    "url": "https://echo-paints.com/admin/all/uploads/1795522436-mediaECHO_GLOSS_ENAMEL.pdf",
    "type": "PDF"
  },
  {
    "name": "Semi-Gloss Enamel",
    "url": "https://echo-paints.com/admin/all/uploads/1795522474-mediaECHO_SEMI_GLOSS_ENAMEL.pdf",
    "type": "PDF"
  },
  {
    "name": "Matt Enamel",
    "url": "https://echo-paints.com/admin/all/uploads/1795522456-mediaECHO_MATT_ENAMEL.pdf",
    "type": "PDF"
  },
  {
    "name": "Wood Varnish",
    "url": "https://echo-paints.com/admin/all/uploads/1795522606-mediaECHO_WOOD_VARNISH.pdf",
    "type": "PDF"
  },
  {
    "name": "Exterior Wood Varnish",
    "url": "https://echo-paints.com/admin/all/uploads/1795522410-mediaECHO_EXTERIOR_WOOD_VARNISH.pdf",
    "type": "PDF"
  },
  {
    "name": "Wood Parquet Varnish",
    "url": "https://echo-paints.com/admin/all/uploads/1795522532-mediaECHO_WOOD_PARQUET_VARNISH.pdf",
    "type": "PDF"
  },
  {
    "name": "Acrylic Roof Coating  (Acrylic Waterproof)",
    "url": "https://echo-paints.com/admin/all/uploads/1795523103-mediaECHO_ACRYLIC_ROOF_COATING.pdf",
    "type": "PDF"
  },
  {
    "name": "Solvent Base Waterproofing",
    "url": "https://echo-paints.com/admin/all/uploads/1795523160-mediaECHO_SOLVENT_BASE_WATERPROOFING.pdf",
    "type": "PDF"
  },
  {
    "name": "Acrylic Exterior Insulator (Exterior Waterproof)",
    "url": "https://echo-paints.com/admin/all/uploads/1795523084-mediaECHO_ACRYLIC_EXTERIOR_INSULATOR.pdf",
    "type": "PDF"
  },
  {
    "name": "Pure Acrylic Waterproof Coating",
    "url": "https://echo-paints.com/admin/all/uploads/1795523445-mediaECHO_PURE_ACRYLIC_WATERPROO.pdf",
    "type": "PDF"
  },
  {
    "name": "Cementitious Waterproof Coating",
    "url": "https://echo-paints.com/admin/all/uploads/1795523123-mediaECHO_CEMENTITIOUS_WATERPROOFING.pdf",
    "type": "PDF"
  },
  {
    "name": "Solvent-Based Bitumen",
    "url": "https://echo-paints.com/admin/all/uploads/1795523524-mediaECHO_SOLVENT_BASED_BITUMEN.pdf",
    "type": "PDF"
  },
  {
    "name": "Water-Based Bitumen",
    "url": "https://echo-paints.com/admin/all/uploads/1795523575-mediaECHO_WATER_BASED_BITUMEN.pdf",
    "type": "PDF"
  },
  {
    "name": "Waterseal (Water Repellent For Stone , Marble)",
    "url": "https://echo-paints.com/admin/all/uploads/1795523240-mediaECHO_WATERSEAL.pdf",
    "type": "PDF"
  },
  {
    "name": "EPOXY PRIMER",
    "url": "https://echo-paints.com/admin/all/uploads/1795527587-mediaECHO_EPOXY_PRIMER.pdf",
    "type": "PDF"
  },
  {
    "name": "SOLVENT BASE EPOXY",
    "url": "https://echo-paints.com/admin/all/uploads/1796806238-mediaECHO_EPOXY%20SOLVENT%20BASE.pdf",
    "type": "PDF"
  },
  {
    "name": "SOLVENT FREE EPOXY (SF)",
    "url": "https://echo-paints.com/admin/all/uploads/1796806214-mediaECHO_SOLVENT_FREE_EPOXY.pdf",
    "type": "PDF"
  },
  {
    "name": "EPOXY ZINC PHOSPATE",
    "url": "https://echo-paints.com/admin/all/uploads/1796811856-mediaECHO_HIGH_BUILD_ZINC_PHOSPHATE_EPOXY.pdf",
    "type": "PDF"
  },
  {
    "name": "ZINC PHOSPHATE TPA PAINT",
    "url": "https://echo-paints.com/admin/all/uploads/1796811996-mediaECHO_HIGH_BUILD_ZINC_PHOSPHATE_EPOXY.docx",
    "type": "DOCX"
  },
  {
    "name": "ZINC RICH EPOXY PRIMER",
    "url": "https://echo-paints.com/admin/all/uploads/1796811953-mediaECHO_ZINC_RICH_EPOXY.pdf",
    "type": "PDF"
  },
  {
    "name": "COURT PAINT",
    "url": "https://echo-paints.com/admin/all/uploads/1793180682-COURT%20PAINT.pdf",
    "type": "PDF"
  },
  {
    "name": "SWIMMING POOL PAINT",
    "url": "https://echo-paints.com/admin/all/uploads/1796811905-mediaECHO_SWIMMING_POOL_PAINT.pdf",
    "type": "PDF"
  },
  {
    "name": "THERMOPLASTIC ACRYLIC PAINT (TPA)",
    "url": "https://echo-paints.com/admin/all/uploads/1796811923-mediaTHERMOPLASTIC%20ACRYLIC%20PAINT%20%28TPA%29.pdf",
    "type": "PDF"
  },
  {
    "name": "PETROLEUM TANK PAINT",
    "url": "https://echo-paints.com/admin/all/uploads/1796812145-mediaECHO_PETROLEUM_TANK_PAINT.pdf",
    "type": "PDF"
  },
  {
    "name": "MARINE ANTIFLOULING PAINT",
    "url": "https://echo-paints.com/admin/all/uploads/1796811886-mediaECHO_MARINE_ANTIFOULING_PAINT.pdf",
    "type": "PDF"
  },
  {
    "name": "TRANSPARENT TOPCONCRETE SEALER",
    "url": "https://echo-paints.com/admin/all/uploads/1796812711-mediaECHO_TRANSPARENT_TOPCONCRETE_SEALER.pdf",
    "type": "PDF"
  },
  {
    "name": "Road Marking Paint",
    "url": "https://echo-paints.com/admin/all/uploads/1796806449-mediaECHO_ROAD_MARKING_PAINT.pdf",
    "type": "PDF"
  },
  {
    "name": "WATER BASED EPOXY",
    "url": "https://echo-paints.com/admin/all/uploads/1796806288-mediaECHO_WATER_BASED_EPOXY.pdf",
    "type": "PDF"
  },
  {
    "name": "ANTI-BACTERIAL EPOXY",
    "url": "https://echo-paints.com/admin/all/uploads/1796805373-mediaECHO_ANTI_BACTERIAL_EPOXY.pdf",
    "type": "PDF"
  },
  {
    "name": "ECHO EPOXY PRIMER",
    "url": "https://echo-paints.com/admin/all/uploads/1796806390-ECHO_EPOXY_PRIMER.pdf",
    "type": "PDF"
  },
  {
    "name": "WATER BASE UNDERCOAT ANTIBACTERIAL",
    "url": "https://echo-paints.com/admin/all/uploads/1796885912-ECHO_WATER_BASE_UNDERCOAT_ANTIBACTERIAL.pdf",
    "type": "PDF"
  },
  {
    "name": "WATER BASE ALKYD ANTIBACTERIAL",
    "url": "https://echo-paints.com/admin/all/uploads/1796886331-ECHO_WATER_BASE_ALKYD_ANTIBACTERIAL.pdf",
    "type": "PDF"
  },
  {
    "name": "ANTI-MICROBIAL PAINT",
    "url": "https://echo-paints.com/admin/all/uploads/1796887336-ECHO_ANTI_MICROBIAL_PAINT.pdf",
    "type": "PDF"
  },
  {
    "name": "ACRYLIC FIRE RETARDANT PAINT",
    "url": "https://echo-paints.com/admin/all/uploads/1796888062-ECHO_ACRYLIC_FIRE_RETARDANT_PAINT.pdf",
    "type": "PDF"
  },
  {
    "name": "ECHO ANTI-CARBONATION PAINT",
    "url": "https://echo-paints.com/admin/all/uploads/1796888709-ECHO_ANTI_CARBONATION_PAINT.pdf",
    "type": "PDF"
  },
  {
    "name": "ECHO UNIVERSAL MULTI SURFACE PRIMER",
    "url": "https://echo-paints.com/admin/all/uploads/1796911558-ECHO_UNIVERSAL_MULTI_SURFACE_PRIMER.pdf",
    "type": "PDF"
  },
  {
    "name": "TUNE (PATINE)",
    "url": "https://echo-paints.com/admin/all/uploads/1796815958-mediaECHO_TUNE_PATINE.pdf",
    "type": "PDF"
  },
  {
    "name": "SPARKLE (STUCCO)",
    "url": "https://echo-paints.com/admin/all/uploads/1796815909-mediaECHO_SPARKLE_STUCCO.pdf",
    "type": "PDF"
  },
  {
    "name": "PERLA (PEARL EFFECT)",
    "url": "https://echo-paints.com/admin/all/uploads/1796815822-ECHO_PERLA_PEARL_EFFECT.pdf",
    "type": "PDF"
  },
  {
    "name": "PRIVILEGE (Pearl with sand effect)",
    "url": "https://echo-paints.com/admin/all/uploads/1796816834-ECHO_PRIVILEGE_PEARL_SAND_EFFECT.pdf",
    "type": "PDF"
  },
  {
    "name": "ROLTEX (FINE / MEDIUM / COARSE)",
    "url": "https://echo-paints.com/admin/all/uploads/1796817163-ROLTEX.pdf",
    "type": "PDF"
  },
  {
    "name": "SINTEX",
    "url": "https://echo-paints.com/admin/all/uploads/1796879344-SINTEX.pdf",
    "type": "PDF"
  },
  {
    "name": "MONOCOUCH",
    "url": "https://echo-paints.com/admin/all/uploads/1796880215-ECHO_MONOCOUCHE.pdf",
    "type": "PDF"
  }
];
const swatches = [
  {
    "name": "Beige white",
    "code": "901",
    "hex": "#f3edd1"
  },
  {
    "name": "Biscuit",
    "code": "910",
    "hex": "#ead5b0"
  },
  {
    "name": "Herb Garden",
    "code": "950",
    "hex": "#85948a"
  },
  {
    "name": "Subtle Green",
    "code": "930",
    "hex": "#c2cac2"
  },
  {
    "name": "Ivory",
    "code": "905",
    "hex": "#faf4c1"
  },
  {
    "name": "Light Grey",
    "code": "912",
    "hex": "#e3e5dd"
  },
  {
    "name": "Brown",
    "code": "940",
    "hex": "#856454"
  },
  {
    "name": "Brut pure",
    "code": "918",
    "hex": "#a9a391"
  },
  {
    "name": "Peach Dark",
    "code": "915",
    "hex": "#f9ca9e"
  },
  {
    "name": "Pale Gilt",
    "code": "907",
    "hex": "#e1c591"
  },
  {
    "name": "Delicate Beige",
    "code": "920",
    "hex": "#d8c4a0"
  },
  {
    "name": "Terra Colta Glaw",
    "code": "960",
    "hex": "#975a4a"
  }
];
const guides = [
  "https://echo-paints.com/admin/all/uploads/1797248817-MediaECHO_MONOCOUCHE_Colour_Catalogue.pdf",
  "https://echo-paints.com/admin/all/uploads/1797249289-MediaECHO_ROLTEX_Colour_Catalogue.pdf",
  "https://echo-paints.com/admin/all/uploads/1797241584-ECHO_SINTEX_Colour_Catalogue.pdf",
  "https://echo-paints.com/admin/all/uploads/1797240657-Mediahorizon%20catalogue.pdf",
  "https://echo-paints.com/admin/all/uploads/1797240367-Mediaflamingo%20catalogue.pdf",
  "https://echo-paints.com/admin/all/uploads/1797240168-MediaEcho%20catalogue-0.pdf.pdf"
];
