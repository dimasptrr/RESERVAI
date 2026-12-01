import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import ReservoirMapCard from './components/ReservoirMapCard';
import GeologicalCrossSectionCard from './components/GeologicalCrossSectionCard';
import FieldSummaryCard from './components/FieldSummaryCard';
import SelectedWellCard from './components/SelectedWellCard';
import WellAnalysisView from './components/WellAnalysisView';
import H2SScreeningView from './components/H2SScreeningView';
import ReportView from './components/ReportView';

import {
  fetchFields,
  fetchWells,
  fetchWellDetail,
  fetchFieldSummary,
  fetchCrossSection
} from './services/api';

export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard'); // 'dashboard' | 'well-analysis' | 'h2s-screening' | 'report'
  const [fields, setFields] = useState(['Donggi', 'Senoro', 'Matindok']);
  const [selectedField, setSelectedField] = useState('Donggi');
  const [datasets, setDatasets] = useState(['FORCE 2020 + Donggi', 'Donggi Well Logs']);
  const [selectedDataset, setSelectedDataset] = useState('FORCE 2020 + Donggi');

  const [wells, setWells] = useState([]);
  const [selectedWellId, setSelectedWellId] = useState('WW-02');
  const [selectedWellDetail, setSelectedWellDetail] = useState(null);
  const [fieldSummary, setFieldSummary] = useState({});
  const [crossSectionData, setCrossSectionData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load field metadata
  useEffect(() => {
    async function loadFields() {
      try {
        const res = await fetchFields();
        if (res.success && res.data.length > 0) {
          setFields(res.data.map((f) => f.name));
          const current = res.data.find((f) => f.name === selectedField);
          if (current) setDatasets(current.datasets);
        }
      } catch (err) {
        console.warn('Using fallback fields data', err);
      }
    }
    loadFields();
  }, []);

  // Load wells & summary on field change
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [wellsRes, summaryRes, csRes] = await Promise.all([
          fetchWells(selectedField),
          fetchFieldSummary(selectedField),
          fetchCrossSection(selectedField)
        ]);

        if (wellsRes.success) {
          setWells(wellsRes.wells);
          // Pick the first well or keep selected if exists in this field
          const hasCurrent = wellsRes.wells.some((w) => w.id === selectedWellId);
          const nextWellId = hasCurrent ? selectedWellId : wellsRes.wells[0]?.id || 'WW-02';
          setSelectedWellId(nextWellId);

          // Fetch full well details including logs
          const detailRes = await fetchWellDetail(nextWellId, selectedField);
          if (detailRes.success) {
            setSelectedWellDetail(detailRes.data);
          }
        }

        if (summaryRes.success) {
          setFieldSummary(summaryRes.summary);
        }

        if (csRes.success) {
          setCrossSectionData(csRes);
        }
      } catch (err) {
        console.error('Error fetching field data:', err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [selectedField]);

  // Load well detail when selectedWellId changes
  const handleSelectWell = async (wellId) => {
    setSelectedWellId(wellId);
    try {
      const res = await fetchWellDetail(wellId, selectedField);
      if (res.success) {
        setSelectedWellDetail(res.data);
      }
    } catch (err) {
      console.error('Error fetching well detail:', err);
    }
  };

  const handleFieldChange = (newField) => {
    setSelectedField(newField);
    if (newField === 'Donggi') setDatasets(['FORCE 2020 + Donggi', 'Donggi Well Logs']);
    else if (newField === 'Senoro') setDatasets(['Senoro Gas Field 3D Logs', 'Regional Sulawesi Basin']);
    else setDatasets(['Matindok Sour Gas Complex Logs']);
  };

  return (
    <div className="min-h-screen flex bg-[#F4F7FA] text-slate-900 antialiased font-sans">
      {/* Left Sidebar */}
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <TopHeader
          fields={fields}
          selectedField={selectedField}
          onFieldChange={handleFieldChange}
          datasets={datasets}
          selectedDataset={selectedDataset}
          onDatasetChange={setSelectedDataset}
          onOpenProfile={() => setActiveNav('report')}
        />

        {/* Content based on Active Navigation Tab */}
        {activeNav === 'dashboard' ? (
          <main className="flex-1 p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Left Center Column (Map & Cross-Section) */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <ReservoirMapCard
                wells={wells}
                selectedWellId={selectedWellId}
                onSelectWell={handleSelectWell}
                crossSectionLine={crossSectionData?.line}
                fieldName={selectedField}
              />

              <GeologicalCrossSectionCard
                wells={wells}
                selectedWellId={selectedWellId}
                onSelectWell={handleSelectWell}
              />
            </div>

            {/* Right Column (Field Summary & Selected Well) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <FieldSummaryCard
                summary={fieldSummary}
                totalWells={wells.length}
                highRiskWells={wells.filter((w) => w.h2sRiskLevel === 'High').length}
              />

              <SelectedWellCard
                well={selectedWellDetail}
                onNavigateScreening={() => setActiveNav('h2s-screening')}
              />
            </div>
          </main>
        ) : activeNav === 'well-analysis' ? (
          <WellAnalysisView
            wells={wells}
            onSelectWell={(id) => {
              handleSelectWell(id);
              setActiveNav('dashboard');
            }}
            fieldName={selectedField}
          />
        ) : activeNav === 'h2s-screening' ? (
          <H2SScreeningView fieldName={selectedField} />
        ) : activeNav === 'report' ? (
          <ReportView
            fieldName={selectedField}
            wells={wells}
            summary={fieldSummary}
          />
        ) : null}
      </div>
    </div>
  );
}
