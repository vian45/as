// =======================
// KONSTANTA WARNA ZONA
// =======================
const ZONA_WARNA = {
    // Zona Permukiman
    'Permukiman': '#ffcc00',
    'Perumahan': '#ffcc00',
    'Permukiman Perdesaan': '#ffcc00',
    
    // Zona Perdagangan
    'Perdagangan': '#ff0000',
    'Perdagangan dan Jasa': '#ff0000',
    
    // Zona Industri
    'Industri': '#00aaff',
    'Industri Sedang': '#00aaff',
    'Industri Berat': '#0088cc',
    'Industri Kecil': '#66ccff',
    
    // Zona RTH
    'RTH': '#00cc44',
    'Taman': '#00cc44',
    'Hutan Kota': '#00cc44',
    
    // Zona Campuran
    'Campuran': '#aa00ff',
    'Mixed Use': '#aa00ff',
    
    // Zona Pariwisata
    'Pariwisata': '#ff66b2',
    'Wisata': '#ff66b2',
    
    // Zona Perkantoran
    'Perkantoran': '#996633',
    'Kantor': '#996633',
    
    // Zona Pendidikan
    'Pendidikan': '#ff9933',
    'Sekolah': '#ff9933',
    
    // Zona Kesehatan
    'Kesehatan': '#ff6699',
    'Rumah Sakit': '#ff6699',
    
    // Zona Peribadatan
    'Peribadatan': '#993366',
    'Masjid': '#993366',
    
    // Zona Perairan
    'Perairan': '#3399ff',
    'Sungai': '#3399ff',
    
    // Zona Pertanian
    'Pertanian': '#66cc33',
    'Sawah': '#66cc33',
    
    // Zona Transportasi
    'Transportasi': '#666666',
    'Jalan': '#666666',
    
    // Zona Sarana Pelayanan Umum
    'Sarana Pelayanan Umum': '#ffaa66',
    'SPU': '#ffaa66',
    
    // Zona Militer
    'Militer': '#556b2f',
    
    // Zona Kuburan
    'Kuburan': '#000000',
    'Makam': '#000000',
    
    // Zona Olahraga
    'Olahraga': '#ff8c00',
    
    // Default
    'default': '#cccccc'
};

// =======================
// KONSTANTA STATUS ZONA (default jika tanpa kegiatan)
// =======================
const ZONA_STATUS = {
    SESUAI: [
        'Permukiman', 'Perumahan', 'Perdagangan', 'Industri',
        'Perdagangan dan Jasa', 'Industri Sedang', 'Industri Kecil',
        'Sarana Pelayanan Umum'
    ],
    BERSYARAT: [
        'Pariwisata', 'Campuran', 'Perkantoran', 'Transportasi',
        'Pendidikan', 'Kesehatan', 'Mixed Use', 'Olahraga',
        'SPU'
    ]
};

// =======================
// ATURAN KEGIATAN vs ZONA
// =======================
const ATURAN_KEGIATAN = {
    'Apotik': {
        sesuai: ['Perdagangan', 'Perdagangan dan Jasa', 'Campuran', 'Sarana Pelayanan Umum', 'SPU'],
        bersyarat: ['Perkantoran', 'Kesehatan']
    },
    'Rumah Sakit': {
        sesuai: ['Kesehatan', 'Sarana Pelayanan Umum', 'SPU', 'Campuran'],
        bersyarat: ['Perkantoran']
    },
    'Sekolah': {
        sesuai: ['Pendidikan', 'Sarana Pelayanan Umum', 'SPU', 'Campuran'],
        bersyarat: ['Permukiman']
    },
    'Perdagangan': {
        sesuai: ['Perdagangan', 'Perdagangan dan Jasa', 'Campuran'],
        bersyarat: ['Permukiman']
    },
    'Industri': {
        sesuai: ['Industri', 'Industri Sedang', 'Industri Kecil'],
        bersyarat: ['Campuran']
    },
    'Permukiman': {
        sesuai: ['Permukiman', 'Perumahan'],
        bersyarat: ['Campuran']
    },
    'Kantor': {
        sesuai: ['Perkantoran', 'Campuran'],
        bersyarat: ['Perdagangan']
    },
    'Hotel': {
        sesuai: ['Pariwisata', 'Campuran'],
        bersyarat: ['Perdagangan']
    },
    'Restoran': {
        sesuai: ['Perdagangan', 'Perdagangan dan Jasa', 'Campuran'],
        bersyarat: ['Pariwisata']
    },
    'default': {
        sesuai: [],
        bersyarat: []
    }
};

// =======================
// UTILITY FUNCTIONS
// =======================

/**
 * Mendapatkan warna berdasarkan nama zona
 */
function getWarnaZona(zona) {
    if (!zona) return ZONA_WARNA.default;
    if (ZONA_WARNA[zona]) return ZONA_WARNA[zona];
    
    // Cek partial match
    for (let key in ZONA_WARNA) {
        if (zona.toLowerCase().includes(key.toLowerCase())) {
            return ZONA_WARNA[key];
        }
    }
    return ZONA_WARNA.default;
}

/**
 * Format luas dari m² ke Hektar
 */
function formatArea(luasM2) {
    return (luasM2 / 10000).toFixed(2);
}

/**
 * Mendapatkan status berdasarkan zona dan kegiatan
 */
function getZonaStatus(zona, kegiatan) {
    if (typeof zona !== 'string' || !zona) return 'Tidak Sesuai';
    
    // Jika kegiatan tidak dipilih, gunakan aturan default berdasarkan nama zona
    if (!kegiatan) {
        for (let key of ZONA_STATUS.SESUAI) {
            if (zona.toLowerCase().includes(key.toLowerCase())) return 'Sesuai';
        }
        for (let key of ZONA_STATUS.BERSYARAT) {
            if (zona.toLowerCase().includes(key.toLowerCase())) return 'Sesuai Bersyarat';
        }
        return 'Tidak Sesuai';
    }

    const aturan = ATURAN_KEGIATAN[kegiatan] || ATURAN_KEGIATAN['default'];
    
    for (let z of aturan.sesuai) {
        if (zona.toLowerCase().includes(z.toLowerCase())) return 'Sesuai';
    }
    for (let z of aturan.bersyarat) {
        if (zona.toLowerCase().includes(z.toLowerCase())) return 'Sesuai Bersyarat';
    }
    return 'Tidak Sesuai';
}

/**
 * Membuang dimensi Z (3D -> 2D)
 */
function removeZ(geojson) {
    const cloned = JSON.parse(JSON.stringify(geojson));
    
    function removeZRecursive(obj) {
        if (Array.isArray(obj)) {
            if (obj.length > 0 && typeof obj[0] === 'number') {
                return [obj[0], obj[1]]; // ambil hanya x dan y
            } else {
                return obj.map(removeZRecursive);
            }
        } else if (obj && typeof obj === 'object') {
            for (let key in obj) {
                obj[key] = removeZRecursive(obj[key]);
            }
            return obj;
        }
        return obj;
    }
    
    return removeZRecursive(cloned);
}

// =======================
// BASEMAP - Humanitarian OSM
// =======================
const osm = L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap, Tiles courtesy of Humanitarian OpenStreetMap Team'
});

const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 19,
    attribution: 'Tiles © Esri'
});

// =======================
// INIT MAP
// =======================
const map = L.map('map', {
    center: [-9.8, 124.3],
    zoom: 9,
    layers: [osm]
});

const baseMaps = {
    "OpenStreetMap (Humanitarian)": osm,
    "Satelit ESRI": satellite
};

// =======================
// VARIABEL LAYER
// =======================
let rdtrLayer;
let pkkprLayer;
let lokasiLayer;
let layerControl;
let currentGeoJSON = null; // Menyimpan geojson yang diupload

// =======================
// LOAD RDTR (WARNA PER ZONA)
// =======================
fetch("data/rdtr.geojson")
    .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status} - File tidak ditemukan`);
        return res.json();
    })
    .then(data => {
        console.log('✅ RDTR loaded:', data.features.length, 'features');
        
        rdtrLayer = L.geoJSON(data, {
            style: feature => {
                const zona = feature.properties.ZONA || 
                            feature.properties.POLA_RUANG || 
                            feature.properties.NAMA_ZONA || 
                            'Unknown';
                const warna = getWarnaZona(zona);
                
                return {
                    color: warna,
                    weight: 1.5,
                    fillColor: warna,
                    fillOpacity: 0.4,
                    opacity: 0.8
                };
            },
            
            onEachFeature: (feature, layer) => {
                const p = feature.properties;
                const zona = p.ZONA || p.POLA_RUANG || p.NAMA_ZONA || 'Tidak diketahui';
                const warna = getWarnaZona(zona);
                
                const popupContent = `
                    <div style="border-left:4px solid ${warna}; padding-left:8px; min-width:200px;">
                        <b>Zona:</b> <span style="color:${warna};font-weight:bold;">${zona}</span><br>
                        <b>Pola Ruang:</b> ${p.POLA_RUANG || '-'}<br>
                        <b>SUBBWP:</b> ${p.SUBBWP || '-'}<br>
                        <b>Keterangan:</b> ${p.KET || '-'}
                    </div>
                `;
                
                layer.bindPopup(popupContent);
                layer.bindTooltip(zona, { permanent: false, direction: 'top' });
            }
        });
        
        rdtrLayer.addTo(map);
        updateLayerControl();
        console.log('🗺️ RDTR layer ditambahkan ke peta');
    })
    .catch(error => {
        console.error('❌ Gagal load RDTR:', error);
        alert('Gagal memuat data RDTR. Pastikan folder data/rdtr.geojson ada.');
    });

// =======================
// LOAD PKKPR (OPSIONAL)
// =======================
fetch("data/pkkpr.geojson")
    .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    })
    .then(data => {
        console.log('✅ PKKPR loaded:', data.features.length, 'features');
        
        pkkprLayer = L.geoJSON(data, {
            style: {
                color: '#0066cc',
                weight: 2,
                fillColor: '#0066cc',
                fillOpacity: 0.3,
                dashArray: '5, 5'
            },
            
            onEachFeature: (feature, layer) => {
                const p = feature.properties;
                
                layer.bindPopup(`
                    <div style="border-left:4px solid #0066cc; padding-left:8px;">
                        <b>Pemohon:</b> ${p.pemohon || p.NAMA || '-'}<br>
                        <b>Jenis Usaha:</b> ${p.jenis_usaha || p.JENIS || '-'}<br>
                        <b>No. Izin:</b> ${p.no_izin || p.NO_IZIN || '-'}
                    </div>
                `);
            }
        });
        
        pkkprLayer.addTo(map);
        updateLayerControl();
    })
    .catch(() => {
        console.log('ℹ️ PKKPR tidak ditemukan, melanjutkan tanpa PKKPR');
    });

// =======================
// LAYER CONTROL
// =======================
function updateLayerControl() {
    if (layerControl) map.removeControl(layerControl);
    
    const overlayMaps = {};
    if (rdtrLayer) overlayMaps['RDTR (Warna per Zona)'] = rdtrLayer;
    if (pkkprLayer) overlayMaps['PKKPR Terbit'] = pkkprLayer;
    
    layerControl = L.control.layers(baseMaps, overlayMaps, {
        collapsed: false,
        position: 'topright'
    }).addTo(map);
}

// =======================
// LEGENDA
// =======================
const legenda = L.control({ position: "bottomright" });

legenda.onAdd = function() {
    const div = L.DomUtil.create("div", "legend");
    
    const kategori = {
        'Permukiman': '#ffcc00',
        'Perdagangan': '#ff0000',
        'Industri': '#00aaff',
        'RTH': '#00cc44',
        'Campuran': '#aa00ff',
        'Pariwisata': '#ff66b2',
        'Perkantoran': '#996633',
        'Pendidikan': '#ff9933',
        'Kesehatan': '#ff6699',
        'Sarana Umum': '#ffaa66',
        'Perairan': '#3399ff',
        'Pertanian': '#66cc33',
        'Transportasi': '#666666',
        'Lainnya': '#cccccc'
    };
    
    let html = "<b>Legenda Zona RDTR</b>";
    
    for (let [nama, warna] of Object.entries(kategori)) {
        html += `
            <div class="legend-item">
                <span class="legend-color" style="background: ${warna};"></span>
                <span class="legend-label">${nama}</span>
            </div>
        `;
    }
    
    div.innerHTML = html;
    return div;
};

legenda.addTo(map);

// =======================
// SCALE BAR
// =======================
L.control.scale({ imperial: false, metric: true, position: 'bottomleft' }).addTo(map);

// =======================
// UPLOAD DATA PEMOHON
// =======================
document.getElementById('uploadGeoJSON').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileName = file.name.toLowerCase();
    const allowedExt = ['.geojson', '.json', '.zip'];
    
    if (!allowedExt.some(ext => fileName.endsWith(ext))) {
        alert('❌ Format tidak didukung. Gunakan .geojson, .json, atau .zip');
        e.target.value = '';
        return;
    }

    // Tampilkan loading
    document.getElementById('hasilAnalisis').innerHTML = `
        <div class="loading-container">
            <div class="loading-spinner"></div>
            <p>⏳ Memproses: ${file.name}...</p>
        </div>
    `;

    try {
        let geojson;

        if (fileName.endsWith('.zip')) {
            // Proses Shapefile
            const arrayBuffer = await file.arrayBuffer();
            const result = await shp(arrayBuffer);
            
            if (Array.isArray(result)) {
                const allFeatures = [];
                result.forEach(layer => {
                    if (layer && layer.features) allFeatures.push(...layer.features);
                });
                geojson = { type: 'FeatureCollection', features: allFeatures };
            } else {
                geojson = result;
            }
        } else {
            // Proses GeoJSON
            const text = await file.text();
            geojson = JSON.parse(text);
        }

        if (!geojson || !geojson.features || geojson.features.length === 0) {
            throw new Error('File tidak memiliki fitur.');
        }

        // Validasi tipe geometri
        const firstFeature = geojson.features[0];
        const geomType = firstFeature.geometry.type;
        
        if (!geomType.includes('Polygon')) {
            throw new Error(`File harus berupa poligon. Tipe yang ditemukan: ${geomType}`);
        }

        // Deteksi CRS
        const coords = firstFeature.geometry.coordinates;
        const flatCoords = coords.flat(Infinity);
        const isWGS84 = flatCoords.every(val => val >= -180 && val <= 180);
        
        if (!isWGS84) {
            console.warn('⚠️ Koordinat di luar rentang WGS84. Pastikan data dalam derajat.');
            alert('Peringatan: Koordinat tidak dalam format WGS84 (derajat). Analisis mungkin gagal.');
        }

        // Simpan geojson untuk keperluan pengajuan
        currentGeoJSON = geojson;
        
        // Panggil fungsi dari halaman jika ada (untuk integrasi dengan form pengajuan)
        if (typeof setGeojsonUploaded === 'function') {
            setGeojsonUploaded(geojson);
        }

        tampilkanLokasi(geojson);

        if (rdtrLayer) {
            analisisPKKPR(geojson);
        } else {
            document.getElementById('hasilAnalisis').innerHTML = 
                '<div class="warning">⚠️ RDTR belum dimuat. Tunggu sebentar...</div>';
        }
    } catch (error) {
        console.error('❌ Error:', error);
        document.getElementById('hasilAnalisis').innerHTML = 
            `<div class="error">❌ Error: ${error.message}</div>`;
    }

    e.target.value = '';
});

// =======================
// TAMPILKAN LOKASI
// =======================
function tampilkanLokasi(geojson) {
    if (lokasiLayer) map.removeLayer(lokasiLayer);
    
    lokasiLayer = L.geoJSON(geojson, {
        style: { 
            color: '#000000', 
            weight: 3, 
            fillColor: '#000000',
            fillOpacity: 0.1, 
            dashArray: '5, 5' 
        },
        
        onEachFeature: (feature, layer) => {
            const props = feature.properties || {};
            const propsList = Object.entries(props)
                .slice(0, 5)
                .map(([k, v]) => `<b>${k}:</b> ${v}`)
                .join('<br>');
            
            layer.bindPopup(`
                <div style="border-left:4px solid #000;padding-left:8px;">
                    <b>📍 LOKASI PEMOHON</b><br>
                    ${propsList || 'Tidak ada atribut'}
                </div>
            `);
        }
    }).addTo(map);
    
    map.fitBounds(lokasiLayer.getBounds(), { padding: [50, 50] });
    console.log('Bounding box lokasi:', lokasiLayer.getBounds().toBBoxString());
}

// =======================
// ANALISIS PKKPR
// =======================
function analisisPKKPR(lokasiGeoJSON) {
    try {
        // Buang dimensi Z
        lokasiGeoJSON = removeZ(lokasiGeoJSON);

        const fiturLokasi = lokasiGeoJSON.features;
        let luasTotal = 0;
        
        fiturLokasi.forEach(f => {
            luasTotal += turf.area(f);
        });
        
        if (luasTotal <= 0) throw new Error('Luas area tidak valid');
        console.log('📏 Luas total lokasi:', luasTotal.toFixed(2), 'm²');

        // Hitung bounding box RDTR untuk debug
        if (rdtrLayer) {
            let rdtrBounds = L.latLngBounds([]);
            rdtrLayer.eachLayer(layer => {
                if (layer.getBounds) rdtrBounds.extend(layer.getBounds());
            });
            console.log('Bounding box RDTR:', rdtrBounds.toBBoxString());
        }

        const zonaResult = {};
        let totalIntersect = 0;

        // Loop setiap fitur lokasi
        fiturLokasi.forEach(fitur => {
            rdtrLayer.eachLayer(layer => {
                const rdtr = layer.feature;
                if (!rdtr || !rdtr.geometry) return;
                
                const type = rdtr.geometry.type;
                if (type !== 'Polygon' && type !== 'MultiPolygon') return;

                try {
                    if (turf.booleanIntersects(fitur, rdtr)) {
                        const intersect = turf.intersect(fitur, rdtr);
                        
                        if (intersect) {
                            const luas = turf.area(intersect);
                            
                            if (luas > 0.1) {
                                const zona = rdtr.properties.ZONA || 
                                            rdtr.properties.POLA_RUANG || 
                                            rdtr.properties.NAMA_ZONA || 
                                            'Tidak diketahui';
                                
                                zonaResult[zona] = (zonaResult[zona] || 0) + luas;
                                totalIntersect += luas;
                                console.log(`✅ Irisan dengan zona ${zona}: ${luas.toFixed(2)} m²`);
                            }
                        }
                    }
                } catch (err) {
                    console.warn('⚠️ Error intersect:', err.message);
                }
            });
        });

        console.log('📊 Total irisan:', totalIntersect.toFixed(2), 'm²');
        
        if (totalIntersect === 0) {
            document.getElementById('hasilAnalisis').innerHTML = 
                '<div class="warning">⚠️ Lokasi tidak beririsan dengan zona RDTR manapun.</div>';
        } else {
            tampilkanHasil(luasTotal, zonaResult, totalIntersect);
        }
    } catch (error) {
        console.error('❌ Error analisis:', error);
        document.getElementById('hasilAnalisis').innerHTML = 
            `<div class="error">❌ Error: ${error.message}</div>`;
    }
}

// =======================
// TAMPILKAN HASIL ANALISIS
// =======================
function tampilkanHasil(luasTotal, zonaResult, totalIntersect) {
    // Ambil kegiatan yang dipilih
    let kegiatan = document.getElementById('jenisKegiatan').value;
    if (kegiatan === 'Lainnya') {
        kegiatan = document.getElementById('kegiatanLainnya').value;
    }

    const sortedItems = Object.entries(zonaResult)
        .sort(([, a], [, b]) => b - a)
        .map(([zona, luas]) => {
            const persen = ((luas / luasTotal) * 100).toFixed(2);
            const status = getZonaStatus(zona, kegiatan);
            const warna = getWarnaZona(zona);
            
            return `
                <div class="zonaItem ${status.toLowerCase().replace(' ', '-')}" 
                     style="border-left-color: ${warna};">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <b>${zona}</b>
                        <span class="status-badge status-${status.toLowerCase().replace(' ', '-')}">
                            ${status}
                        </span>
                    </div>
                    <div style="margin-top:5px;">
                        Luas: ${formatArea(luas)} Ha (${persen}%)
                    </div>
                </div>
            `;
        }).join('');

    // Tentukan status global
    let statusGlobal = 'Sesuai';
    if (Object.keys(zonaResult).some(zona => getZonaStatus(zona, kegiatan) === 'Tidak Sesuai')) {
        statusGlobal = 'Tidak Sesuai';
    } else if (Object.keys(zonaResult).some(zona => getZonaStatus(zona, kegiatan) === 'Sesuai Bersyarat')) {
        statusGlobal = 'Sesuai Bersyarat';
    }

    const persenTotal = ((totalIntersect / luasTotal) * 100).toFixed(2);
    const statusClass = statusGlobal.toLowerCase().replace(' ', '-');

    const html = `
        <div style="margin-bottom:15px; padding:12px; background:#f0f8ff; border-radius:6px;">
            <b>📊 RINGKASAN</b><br>
            Total Luas: ${formatArea(luasTotal)} Ha<br>
            Beririsan: ${formatArea(totalIntersect)} Ha (${persenTotal}%)
        </div>
        <h4 style="margin:10px 0;">📋 DETAIL PER ZONA:</h4>
        ${sortedItems}
        <div class="statusBox status-${statusClass}">
            <div>STATUS AKHIR PKKPR</div>
            <div style="font-size:20px; font-weight:bold;">${statusGlobal}</div>
        </div>
    `;

    document.getElementById('hasilAnalisis').innerHTML = html;
    
    // ===========================================
    // INTEGRASI DENGAN FORM PENGAJUAN PERMOHONAN
    // ===========================================
    // Panggil fungsi dari halaman jika ada (untuk mengaktifkan tombol ajukan)
    if (typeof setHasilAnalisis === 'function') {
        setHasilAnalisis(luasTotal, zonaResult, totalIntersect);
    }
}

// =======================
// EXPOSE FUNCTIONS TO GLOBAL SCOPE
// =======================
// Fungsi-fungsi ini bisa dipanggil dari konsol atau script lain
window.getCurrentGeoJSON = function() {
    return currentGeoJSON;
};

window.forceAnalisis = function() {
    if (currentGeoJSON && rdtrLayer) {
        analisisPKKPR(currentGeoJSON);
    } else {
        alert('Tidak ada data untuk dianalisis');
    }
};

// =======================
// INITIALIZATION
// =======================
console.log('✅ Aplikasi siap! Map.js berhasil dimuat');
console.log('🌍 Menggunakan Humanitarian OSM tile layer');