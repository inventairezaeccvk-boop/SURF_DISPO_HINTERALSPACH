var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Rservefoncire1AUe_1 = new ol.format.GeoJSON();
var features_Rservefoncire1AUe_1 = format_Rservefoncire1AUe_1.readFeatures(json_Rservefoncire1AUe_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rservefoncire1AUe_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rservefoncire1AUe_1.addFeatures(features_Rservefoncire1AUe_1);
var lyr_Rservefoncire1AUe_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rservefoncire1AUe_1, 
                style: style_Rservefoncire1AUe_1,
                popuplayertitle: 'Réserve foncière (1AUe)',
                interactive: true,
                title: '<img src="styles/legend/Rservefoncire1AUe_1.png" /> Réserve foncière (1AUe)'
            });
var format_Surfacemobilisable_2 = new ol.format.GeoJSON();
var features_Surfacemobilisable_2 = format_Surfacemobilisable_2.readFeatures(json_Surfacemobilisable_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Surfacemobilisable_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Surfacemobilisable_2.addFeatures(features_Surfacemobilisable_2);
var lyr_Surfacemobilisable_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Surfacemobilisable_2, 
                style: style_Surfacemobilisable_2,
                popuplayertitle: 'Surface mobilisable ',
                interactive: true,
                title: '<img src="styles/legend/Surfacemobilisable_2.png" /> Surface mobilisable '
            });
var format_LimitedelaZAE_3 = new ol.format.GeoJSON();
var features_LimitedelaZAE_3 = format_LimitedelaZAE_3.readFeatures(json_LimitedelaZAE_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimitedelaZAE_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitedelaZAE_3.addFeatures(features_LimitedelaZAE_3);
var lyr_LimitedelaZAE_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitedelaZAE_3, 
                style: style_LimitedelaZAE_3,
                popuplayertitle: 'Limite de la ZAE',
                interactive: false,
                title: '<img src="styles/legend/LimitedelaZAE_3.png" /> Limite de la ZAE'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Rservefoncire1AUe_1.setVisible(true);lyr_Surfacemobilisable_2.setVisible(true);lyr_LimitedelaZAE_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Rservefoncire1AUe_1,lyr_Surfacemobilisable_2,lyr_LimitedelaZAE_3];
lyr_Rservefoncire1AUe_1.set('fieldAliases', {'fid': 'fid', 'LIBELLE': 'LIBELLE', 'LIBELONG': 'LIBELONG', 'TYPEZONE': 'TYPEZONE', 'NOMFIC': 'NOMFIC', 'URLFIC': 'URLFIC', 'IDURBA': 'IDURBA', 'DATVALID': 'DATVALID', 'SURFACE': 'SURFACE', });
lyr_Surfacemobilisable_2.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'TYPE_SURFACE': 'TYPE_SURFACE', 'SURFACE': 'SURFACE', });
lyr_LimitedelaZAE_3.set('fieldAliases', {'id': 'id', 'COMMUNE': 'COMMUNE', 'SUPERFICIE': 'SUPERFICIE', });
lyr_Rservefoncire1AUe_1.set('fieldImages', {'fid': 'TextEdit', 'LIBELLE': 'TextEdit', 'LIBELONG': 'TextEdit', 'TYPEZONE': 'TextEdit', 'NOMFIC': 'TextEdit', 'URLFIC': 'TextEdit', 'IDURBA': 'TextEdit', 'DATVALID': 'TextEdit', 'SURFACE': 'TextEdit', });
lyr_Surfacemobilisable_2.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'TYPE_SURFACE': 'TextEdit', 'SURFACE': 'TextEdit', });
lyr_LimitedelaZAE_3.set('fieldImages', {'id': 'TextEdit', 'COMMUNE': 'TextEdit', 'SUPERFICIE': 'TextEdit', });
lyr_Rservefoncire1AUe_1.set('fieldLabels', {'fid': 'hidden field', 'LIBELLE': 'hidden field', 'LIBELONG': 'hidden field', 'TYPEZONE': 'hidden field', 'NOMFIC': 'hidden field', 'URLFIC': 'hidden field', 'IDURBA': 'hidden field', 'DATVALID': 'hidden field', 'SURFACE': 'inline label - visible with data', });
lyr_Surfacemobilisable_2.set('fieldLabels', {'fid': 'hidden field', 'ID': 'hidden field', 'TYPE_SURFACE': 'hidden field', 'SURFACE': 'inline label - visible with data', });
lyr_LimitedelaZAE_3.set('fieldLabels', {'id': 'hidden field', 'COMMUNE': 'hidden field', 'SUPERFICIE': 'hidden field', });
lyr_LimitedelaZAE_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});