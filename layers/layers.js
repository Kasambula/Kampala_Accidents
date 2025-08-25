var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_kampala_accident_data_1 = new ol.format.GeoJSON();
var features_kampala_accident_data_1 = format_kampala_accident_data_1.readFeatures(json_kampala_accident_data_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kampala_accident_data_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kampala_accident_data_1.addFeatures(features_kampala_accident_data_1);
var lyr_kampala_accident_data_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kampala_accident_data_1, 
                style: style_kampala_accident_data_1,
                popuplayertitle: 'kampala_accident_data',
                interactive: true,
                title: '<img src="styles/legend/kampala_accident_data_1.png" /> kampala_accident_data'
            });
var format_kampala_boundary_2 = new ol.format.GeoJSON();
var features_kampala_boundary_2 = format_kampala_boundary_2.readFeatures(json_kampala_boundary_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kampala_boundary_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kampala_boundary_2.addFeatures(features_kampala_boundary_2);
var lyr_kampala_boundary_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kampala_boundary_2, 
                style: style_kampala_boundary_2,
                popuplayertitle: 'kampala_boundary',
                interactive: true,
                title: '<img src="styles/legend/kampala_boundary_2.png" /> kampala_boundary'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_kampala_accident_data_1.setVisible(true);lyr_kampala_boundary_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_kampala_accident_data_1,lyr_kampala_boundary_2];
lyr_kampala_accident_data_1.set('fieldAliases', {'fid': 'fid', 'accident_type': 'type_of_accident', 'severity': 'severity_of_accident', 'num_vehicles': 'number_of_vehicles', 'num_casualities': 'number_of_casualities', 'timestamp': 'timestamp', 'photo_evidence': 'photo_evidence', 'description': 'description', 'report_id': 'report_id', 'longtitude': 'longtitude', 'latitude': 'latitude', });
lyr_kampala_boundary_2.set('fieldAliases', {'fid': 'fid', '2020': '2020', });
lyr_kampala_accident_data_1.set('fieldImages', {'fid': 'Hidden', 'accident_type': 'ValueMap', 'severity': 'ValueMap', 'num_vehicles': 'Range', 'num_casualities': 'Range', 'timestamp': 'DateTime', 'photo_evidence': 'ExternalResource', 'description': 'TextEdit', 'report_id': 'TextEdit', 'longtitude': 'TextEdit', 'latitude': 'TextEdit', });
lyr_kampala_boundary_2.set('fieldImages', {'fid': 'TextEdit', '2020': 'TextEdit', });
lyr_kampala_accident_data_1.set('fieldLabels', {'accident_type': 'inline label - visible with data', 'severity': 'inline label - visible with data', 'num_vehicles': 'no label', 'num_casualities': 'no label', 'timestamp': 'no label', 'photo_evidence': 'no label', 'description': 'no label', 'report_id': 'no label', 'longtitude': 'no label', 'latitude': 'no label', });
lyr_kampala_boundary_2.set('fieldLabels', {'fid': 'no label', '2020': 'no label', });
lyr_kampala_boundary_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});