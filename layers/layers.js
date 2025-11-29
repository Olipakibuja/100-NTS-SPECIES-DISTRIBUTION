ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([3233011.972461, -1429278.673954, 4502118.459539, -110293.711048]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Floristicregion_1 = new ol.format.GeoJSON();
var features_Floristicregion_1 = format_Floristicregion_1.readFeatures(json_Floristicregion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Floristicregion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Floristicregion_1.addFeatures(features_Floristicregion_1);
var lyr_Floristicregion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Floristicregion_1, 
                style: style_Floristicregion_1,
                popuplayertitle: 'Floristic region',
                interactive: true,
                title: '<img src="styles/legend/Floristicregion_1.png" /> Floristic region'
            });
var format_NTSSPECIES_2 = new ol.format.GeoJSON();
var features_NTSSPECIES_2 = format_NTSSPECIES_2.readFeatures(json_NTSSPECIES_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NTSSPECIES_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NTSSPECIES_2.addFeatures(features_NTSSPECIES_2);
cluster_NTSSPECIES_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_NTSSPECIES_2
});
var lyr_NTSSPECIES_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_NTSSPECIES_2, 
                style: style_NTSSPECIES_2,
                popuplayertitle: 'NTS SPECIES',
                interactive: true,
    title: 'NTS SPECIES<br />\
    <img src="styles/legend/NTSSPECIES_2_0.png" /> Adansonia digitata<br />\
    <img src="styles/legend/NTSSPECIES_2_1.png" /> Afrocarpus usambarensis<br />\
    <img src="styles/legend/NTSSPECIES_2_2.png" /> Afzelia quanzensis<br />\
    <img src="styles/legend/NTSSPECIES_2_3.png" /> Albizia gummifera<br />\
    <img src="styles/legend/NTSSPECIES_2_4.png" /> Albizia schimperiana<br />\
    <img src="styles/legend/NTSSPECIES_2_5.png" /> Allanblackia ulugurensis<br />\
    <img src="styles/legend/NTSSPECIES_2_6.png" /> Aloe ballyi<br />\
    <img src="styles/legend/NTSSPECIES_2_7.png" /> Baphia kirkii<br />\
    <img src="styles/legend/NTSSPECIES_2_8.png" /> Brachystegia spiciformis<br />\
    <img src="styles/legend/NTSSPECIES_2_9.png" /> Brochoneura usambarensis<br />\
    <img src="styles/legend/NTSSPECIES_2_10.png" /> Bussea eggelingii<br />\
    <img src="styles/legend/NTSSPECIES_2_11.png" /> Chrysalidocarpus pembanus (Syn. Dypsis pembana)<br />\
    <img src="styles/legend/NTSSPECIES_2_12.png" /> Coffea kimbozensis<br />\
    <img src="styles/legend/NTSSPECIES_2_13.png" /> Cola lukei<br />\
    <img src="styles/legend/NTSSPECIES_2_14.png" /> Cola quentinii<br />\
    <img src="styles/legend/NTSSPECIES_2_15.png" /> Cola usambarensis<br />\
    <img src="styles/legend/NTSSPECIES_2_16.png" /> Cordia africana<br />\
    <img src="styles/legend/NTSSPECIES_2_17.png" /> Cordyla densiflora<br />\
    <img src="styles/legend/NTSSPECIES_2_18.png" /> Croton macrostachyus<br />\
    <img src="styles/legend/NTSSPECIES_2_19.png" /> Croton megalocarpus<br />\
    <img src="styles/legend/NTSSPECIES_2_20.png" /> Cynometra longipedicellata<br />\
    <img src="styles/legend/NTSSPECIES_2_21.png" /> Cynometra ulugurensis<br />\
    <img src="styles/legend/NTSSPECIES_2_22.png" /> Dalbergia acariaeantha<br />\
    <img src="styles/legend/NTSSPECIES_2_23.png" /> Dalbergia melanoxylon<br />\
    <img src="styles/legend/NTSSPECIES_2_24.png" /> Encephalartos sclavoi<br />\
    <img src="styles/legend/NTSSPECIES_2_25.png" /> Entandrophragma bussei<br />\
    <img src="styles/legend/NTSSPECIES_2_26.png" /> Erythrina abyssinica<br />\
    <img src="styles/legend/NTSSPECIES_2_27.png" /> Erythrina sacleuxii<br />\
    <img src="styles/legend/NTSSPECIES_2_28.png" /> Euphorbia neospinescens<br />\
    <img src="styles/legend/NTSSPECIES_2_29.png" /> Faidherbia albida<br />\
    <img src="styles/legend/NTSSPECIES_2_30.png" /> Ficus thonningii<br />\
    <img src="styles/legend/NTSSPECIES_2_31.png" /> Gigasiphon macrosiphon<br />\
    <img src="styles/legend/NTSSPECIES_2_32.png" /> Guibourtia schliebenii<br />\
    <img src="styles/legend/NTSSPECIES_2_33.png" /> Huberantha verdcourtii<br />\
    <img src="styles/legend/NTSSPECIES_2_34.png" /> Isoberlinia scheffleri<br />\
    <img src="styles/legend/NTSSPECIES_2_35.png" /> Julbernardia magnistipulata<br />\
    <img src="styles/legend/NTSSPECIES_2_36.png" /> Juniperus procera<br />\
    <img src="styles/legend/NTSSPECIES_2_37.png" /> Karomia gigas<br />\
    <img src="styles/legend/NTSSPECIES_2_38.png" /> Khaya anthotheca<br />\
    <img src="styles/legend/NTSSPECIES_2_39.png" /> Kuloa usambarensis<br />\
    <img src="styles/legend/NTSSPECIES_2_40.png" /> Lijndenia brenanii<br />\
    <img src="styles/legend/NTSSPECIES_2_41.png" /> Lingelsheimia sylvestris<br />\
    <img src="styles/legend/NTSSPECIES_2_42.png" /> Markhamia lutea<br />\
    <img src="styles/legend/NTSSPECIES_2_43.png" /> Milicia excelsa<br />\
    <img src="styles/legend/NTSSPECIES_2_44.png" /> Mkilua fragrans<br />\
    <img src="styles/legend/NTSSPECIES_2_45.png" /> Monotes lutambensis<br />\
    <img src="styles/legend/NTSSPECIES_2_46.png" /> Newtonia buchananii<br />\
    <img src="styles/legend/NTSSPECIES_2_47.png" /> Osyris lanceolata<br />\
    <img src="styles/legend/NTSSPECIES_2_48.png" /> Pandanus rabaiensis<br />\
    <img src="styles/legend/NTSSPECIES_2_49.png" /> Parinari curatellifolia<br />\
    <img src="styles/legend/NTSSPECIES_2_50.png" /> Parkia filicoidea<br />\
    <img src="styles/legend/NTSSPECIES_2_51.png" /> Pericopsis angolensis<br />\
    <img src="styles/legend/NTSSPECIES_2_52.png" /> Premna schliebenii<br />\
    <img src="styles/legend/NTSSPECIES_2_53.png" /> Prioria msoo<br />\
    <img src="styles/legend/NTSSPECIES_2_54.png" /> Prunus africana<br />\
    <img src="styles/legend/NTSSPECIES_2_55.png" /> Pterocarpus angolensis<br />\
    <img src="styles/legend/NTSSPECIES_2_56.png" /> Rauvolfia afra<br />\
    <img src="styles/legend/NTSSPECIES_2_57.png" /> Sclerocarya birrea<br />\
    <img src="styles/legend/NTSSPECIES_2_58.png" /> Senegalia senegal<br />\
    <img src="styles/legend/NTSSPECIES_2_59.png" /> Sorindeia madagascariensis<br />\
    <img src="styles/legend/NTSSPECIES_2_60.png" /> Syzygium guineense<br />\
    <img src="styles/legend/NTSSPECIES_2_61.png" /> Tamarindus indica<br />\
    <img src="styles/legend/NTSSPECIES_2_62.png" /> Terminalia brownii<br />\
    <img src="styles/legend/NTSSPECIES_2_63.png" /> Trichilia emetica<br />\
    <img src="styles/legend/NTSSPECIES_2_64.png" /> Uapaca kirkiana<br />\
    <img src="styles/legend/NTSSPECIES_2_65.png" /> Vangueria infausta<br />\
    <img src="styles/legend/NTSSPECIES_2_66.png" /> Vangueria pallidiflora<br />\
    <img src="styles/legend/NTSSPECIES_2_67.png" /> Vitex doniana<br />\
    <img src="styles/legend/NTSSPECIES_2_68.png" /> Vitex mombassae<br />\
    <img src="styles/legend/NTSSPECIES_2_69.png" /> Vitex zanzibarensis<br />\
    <img src="styles/legend/NTSSPECIES_2_70.png" /> Warburgia elongata<br />\
    <img src="styles/legend/NTSSPECIES_2_71.png" /> Warburgia stuhlmannii<br />\
    <img src="styles/legend/NTSSPECIES_2_72.png" /> Warburgia ugandensis<br />\
    <img src="styles/legend/NTSSPECIES_2_73.png" /> Zanthoxylum deremense<br />\
    <img src="styles/legend/NTSSPECIES_2_74.png" /> Zanthoxylum holtzianum<br />\
    <img src="styles/legend/NTSSPECIES_2_75.png" /> Zenkerella perplexa<br />\
    <img src="styles/legend/NTSSPECIES_2_76.png" /> Ziziphus mucronata<br />\
    <img src="styles/legend/NTSSPECIES_2_77.png" /> Ziziphus robertsoniana<br />\
    <img src="styles/legend/NTSSPECIES_2_78.png" /> <br />' });
var format_Lake_3 = new ol.format.GeoJSON();
var features_Lake_3 = format_Lake_3.readFeatures(json_Lake_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lake_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lake_3.addFeatures(features_Lake_3);
var lyr_Lake_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lake_3, 
                style: style_Lake_3,
                popuplayertitle: 'Lake',
                interactive: true,
                title: '<img src="styles/legend/Lake_3.png" /> Lake'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Floristicregion_1.setVisible(true);lyr_NTSSPECIES_2.setVisible(true);lyr_Lake_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Floristicregion_1,lyr_NTSSPECIES_2,lyr_Lake_3];
lyr_Floristicregion_1.set('fieldAliases', {'floristic': 'floristic', });
lyr_NTSSPECIES_2.set('fieldAliases', {'SN': 'SN', 'Taxon': 'Taxon', 'IUCN_Red_L': 'IUCN_Red_L', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'T_region': 'T_region', 'Decimal_La': 'Decimal_La', 'Decimal_Lo': 'Decimal_Lo', });
lyr_Lake_3.set('fieldAliases', {'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'GTZLAKE_': 'GTZLAKE_', 'GTZLAKE_ID': 'GTZLAKE_ID', 'NAME': 'NAME', 'SYMBOL': 'SYMBOL', 'SYMBOL1': 'SYMBOL1', 'lake': 'lake', });
lyr_Floristicregion_1.set('fieldImages', {'floristic': 'TextEdit', });
lyr_NTSSPECIES_2.set('fieldImages', {'SN': 'TextEdit', 'Taxon': 'TextEdit', 'IUCN_Red_L': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'T_region': 'TextEdit', 'Decimal_La': 'TextEdit', 'Decimal_Lo': 'TextEdit', });
lyr_Lake_3.set('fieldImages', {'AREA': 'TextEdit', 'PERIMETER': 'TextEdit', 'GTZLAKE_': 'TextEdit', 'GTZLAKE_ID': 'TextEdit', 'NAME': 'TextEdit', 'SYMBOL': 'Range', 'SYMBOL1': 'Range', 'lake': 'TextEdit', });
lyr_Floristicregion_1.set('fieldLabels', {'floristic': 'inline label - always visible', });
lyr_NTSSPECIES_2.set('fieldLabels', {'SN': 'no label', 'Taxon': 'inline label - always visible', 'IUCN_Red_L': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'T_region': 'inline label - always visible', 'Decimal_La': 'no label', 'Decimal_Lo': 'no label', });
lyr_Lake_3.set('fieldLabels', {'AREA': 'no label', 'PERIMETER': 'hidden field', 'GTZLAKE_': 'no label', 'GTZLAKE_ID': 'no label', 'NAME': 'no label', 'SYMBOL': 'no label', 'SYMBOL1': 'no label', 'lake': 'no label', });
lyr_Lake_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});