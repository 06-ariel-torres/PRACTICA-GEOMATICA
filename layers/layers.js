var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_Poligono_Base_1 = new ol.format.GeoJSON();
var features_Poligono_Base_1 = format_Poligono_Base_1.readFeatures(json_Poligono_Base_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Poligono_Base_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Poligono_Base_1.addFeatures(features_Poligono_Base_1);
var lyr_Poligono_Base_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Poligono_Base_1, 
                style: style_Poligono_Base_1,
                popuplayertitle: 'Poligono_Base',
                interactive: true,
                title: '<img src="styles/legend/Poligono_Base_1.png" /> Poligono_Base'
            });
var format_Equipamentos_2 = new ol.format.GeoJSON();
var features_Equipamentos_2 = format_Equipamentos_2.readFeatures(json_Equipamentos_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Equipamentos_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Equipamentos_2.addFeatures(features_Equipamentos_2);
var lyr_Equipamentos_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Equipamentos_2, 
                style: style_Equipamentos_2,
                popuplayertitle: 'Equipamentos',
                interactive: true,
                title: '<img src="styles/legend/Equipamentos_2.png" /> Equipamentos'
            });
var format_Lotes_Urbanos_3 = new ol.format.GeoJSON();
var features_Lotes_Urbanos_3 = format_Lotes_Urbanos_3.readFeatures(json_Lotes_Urbanos_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lotes_Urbanos_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lotes_Urbanos_3.addFeatures(features_Lotes_Urbanos_3);
var lyr_Lotes_Urbanos_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lotes_Urbanos_3, 
                style: style_Lotes_Urbanos_3,
                popuplayertitle: 'Lotes_Urbanos',
                interactive: true,
                title: '<img src="styles/legend/Lotes_Urbanos_3.png" /> Lotes_Urbanos'
            });
var format_Red_Vial_4 = new ol.format.GeoJSON();
var features_Red_Vial_4 = format_Red_Vial_4.readFeatures(json_Red_Vial_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Red_Vial_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Red_Vial_4.addFeatures(features_Red_Vial_4);
var lyr_Red_Vial_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Red_Vial_4, 
                style: style_Red_Vial_4,
                popuplayertitle: 'Red_Vial',
                interactive: true,
                title: '<img src="styles/legend/Red_Vial_4.png" /> Red_Vial'
            });
var format_Areas_Verdes_5 = new ol.format.GeoJSON();
var features_Areas_Verdes_5 = format_Areas_Verdes_5.readFeatures(json_Areas_Verdes_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Areas_Verdes_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Areas_Verdes_5.addFeatures(features_Areas_Verdes_5);
var lyr_Areas_Verdes_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Areas_Verdes_5, 
                style: style_Areas_Verdes_5,
                popuplayertitle: 'Areas_Verdes',
                interactive: true,
                title: '<img src="styles/legend/Areas_Verdes_5.png" /> Areas_Verdes'
            });
var format_Parcela_6 = new ol.format.GeoJSON();
var features_Parcela_6 = format_Parcela_6.readFeatures(json_Parcela_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parcela_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parcela_6.addFeatures(features_Parcela_6);
var lyr_Parcela_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parcela_6, 
                style: style_Parcela_6,
                popuplayertitle: 'Parcela',
                interactive: true,
                title: '<img src="styles/legend/Parcela_6.png" /> Parcela'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Poligono_Base_1.setVisible(true);lyr_Equipamentos_2.setVisible(true);lyr_Lotes_Urbanos_3.setVisible(true);lyr_Red_Vial_4.setVisible(true);lyr_Areas_Verdes_5.setVisible(true);lyr_Parcela_6.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Poligono_Base_1,lyr_Equipamentos_2,lyr_Lotes_Urbanos_3,lyr_Red_Vial_4,lyr_Areas_Verdes_5,lyr_Parcela_6];
lyr_Poligono_Base_1.set('fieldAliases', {'id': 'id', });
lyr_Equipamentos_2.set('fieldAliases', {'id': 'id', });
lyr_Lotes_Urbanos_3.set('fieldAliases', {'id': 'id', 'Area_Km2': 'Area_Km2', });
lyr_Red_Vial_4.set('fieldAliases', {'id': 'id', });
lyr_Areas_Verdes_5.set('fieldAliases', {'id': 'id', });
lyr_Parcela_6.set('fieldAliases', {'id': 'id', });
lyr_Poligono_Base_1.set('fieldImages', {'id': '', });
lyr_Equipamentos_2.set('fieldImages', {'id': '', });
lyr_Lotes_Urbanos_3.set('fieldImages', {'id': '', 'Area_Km2': '', });
lyr_Red_Vial_4.set('fieldImages', {'id': '', });
lyr_Areas_Verdes_5.set('fieldImages', {'id': '', });
lyr_Parcela_6.set('fieldImages', {'id': '', });
lyr_Poligono_Base_1.set('fieldLabels', {'id': 'no label', });
lyr_Equipamentos_2.set('fieldLabels', {'id': 'no label', });
lyr_Lotes_Urbanos_3.set('fieldLabels', {'id': 'no label', 'Area_Km2': 'no label', });
lyr_Red_Vial_4.set('fieldLabels', {'id': 'inline label - visible with data', });
lyr_Areas_Verdes_5.set('fieldLabels', {'id': 'no label', });
lyr_Parcela_6.set('fieldLabels', {'id': 'no label', });
lyr_Parcela_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});