// ═══════════════════════════════════════════════════════════════
//  AGROVIP S.A. — DATOS DE MERCADO
//  Actualizado automáticamente cada jueves por GitHub Actions
//  Última actualización: 17 Dic 2026
//  ⚠ No editar manualmente — se sobreescribe cada jueves
// ═══════════════════════════════════════════════════════════════

const DATOS = {

  semana: {
    numero:      51,
    periodo:     "14–20 Dic 2026",
    actualizado: "17 Dic 2026",

    precio_productor:     0.0,
    precio_productor_ant: 0.0,

    walmart: 4.97,

    usda_ny:  36.0,
    usda_la:  17.5,
    usda_fob: 26.0,

    retail: {
      "walmart": {
            "precio_unidad": 4.97,
            "kg_equiv": 12.4,
            "url": "https://www.walmart.com/ip/Fresh-Dragon-Fruit-Each/638705858"
      },
      "publix": {
            "precio_unidad": 5.53,
            "kg_equiv": 13.8,
            "oferta": 4.41,
            "oferta_pct": 20,
            "url": "https://www.publix.com/pd/dragon-fruit/RIO-PCI-107583"
      },
      "sprouts": {
            "precio_unidad": 4.99,
            "kg_equiv": 12.5,
            "url": "https://shop.sprouts.com/store/sprouts/products/16346073-dragonfruit-pitaya-each"
      },
      "whole_foods": {
            "precio_unidad": 5.49,
            "kg_equiv": 13.7,
            "url": "https://www.wholefoodsmarket.com/product/produce-dragon-fruit-b07fzct282"
      },
      "whole_foods_lb": {
            "precio_lb": 6.99,
            "kg_equiv": 15.4,
            "nota": "Orgánico por peso",
            "url": "https://www.wholefoodsmarket.com/product/produce-dragon-fruit-b07fzct282"
      },
      "kroger": {
            "precio_unidad": 4.97,
            "kg_equiv": 12.4,
            "url": "https://www.kroger.com/p/white-dragon-fruit/0000000003040"
      }
},

    tendencia:      "incierta",
    oferta_ecuador: "baja",

    mango: false,
    fresas: false,
    blueberries: false,
    cerezas: false,
    lichi: false,
    uvas: false,

    nota: "Menor competencia estacional esta semana. Mejor posición para pitahaya en percha.",

    proyeccion: [
      { sem: 52, periodo: "Sem 52", prod: 0.98, usda_la: 17.5, dir: "alza", razon: "Menor competencia estacional." },
      { sem: 53, periodo: "Sem 53", prod: 0.98, usda_la: 17.5, dir: "estable", razon: "Mercado estable a corto plazo." }
    ]
  },

  historial: [
    { sem:51, periodo:"14–20 Dic 2026", prod:0.0, ny:36.0, la:17.5, tend:"incierta", comps:[], retail_avg:13.1 }
  ],

  config: {
    flete_mar:   1.74,
    flete_cam:   0.50,
    flete_sf:    0.65,
    margen:      0.14,
    kg_cont:     17280,
    peso_unidad: 0.40,
    margenes_cadena: {
      exportador:   0.65,
      importador:   0.22,
      distribuidor: 0.19,
      supermercado: 0.34
    }
  }
};
