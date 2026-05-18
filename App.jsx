/* CUT ONCE CARPENTRY - MOBILE WEB APP

HOW TO USE THIS APP:

1. Copy this file into a React / Next.js / Vite project.


2. Deploy free using Vercel.com or Netlify.com.


3. Open the web link on your phone.


4. Tap:

iPhone: Share > Add to Home Screen

Android: Menu > Install App / Add to Home Screen



5. The app will behave like a normal phone app.



FEATURES:

Door rail/stile/panel calculator

Saved jobs

Project history

Search/filter

CSV export

Printable cut sheets

Local storage

Mobile workshop layout


CALCULATION RULES:

Rail tenons = 9.5mm each end

Groove depth = 9.5mm

Panel insertion = 8mm


*/

export default function CutOnceDoorCalculator() { const React = window.React; const { useState, useEffect } = React;

const sizeOptions = [70, 80, 90, 100]; const TENON = 9.5; const PANEL_INSERTION = 8;

const [jobName, setJobName] = useState(""); const [customer, setCustomer] = useState(""); const [doorHeight, setDoorHeight] = useState(720); const [doorWidth, setDoorWidth] = useState(500); const [stileWidth, setStileWidth] = useState(70); const [railWidth, setRailWidth] = useState(70); const [notes, setNotes] = useState(""); const [savedJobs, setSavedJobs] = useState([]); const [selectedProject, setSelectedProject] = useState("All Projects"); const [showSummary, setShowSummary] = useState(true); const [projectName, setProjectName] = useState(""); const [search, setSearch] = useState("");

useEffect(() => { const stored = localStorage.getItem("cutonce_jobs"); if (stored) { setSavedJobs(JSON.parse(stored)); } }, []);

useEffect(() => { localStorage.setItem("cutonce_jobs", JSON.stringify(savedJobs)); }, [savedJobs]);

const stileLength = Number(doorHeight); const railLength = Number(doorWidth) - (2 * Number(stileWidth)) + (2 * TENON); const panelWidth = Number(doorWidth) - (2 * Number(stileWidth)) + (2 * PANEL_INSERTION); const panelHeight = Number(doorHeight) - (2 * Number(railWidth)) + (2 * PANEL_INSERTION);

const saveJob = () => { if (!jobName) return;

const newJob = {
  projectName,
  id: Date.now(),
  date: new Date().toLocaleString(),
  jobName,
  customer,
  doorHeight,
  doorWidth,
  stileWidth,
  railWidth,
  stileLength,
  railLength,
  panelWidth,
  panelHeight,
  notes,
};

setSavedJobs([newJob, ...savedJobs]);

};

const loadJob = (job) => { setJobName(job.jobName); setCustomer(job.customer); setDoorHeight(job.doorHeight); setDoorWidth(job.doorWidth); setStileWidth(job.stileWidth); setRailWidth(job.railWidth); setNotes(job.notes); };

const deleteJob = (id) => { setSavedJobs(savedJobs.filter((job) => job.id !== id)); };

const duplicateJob = (job) => {
  const duplicated = {
    ...job,
    id: Date.now(),
    jobName: `${job.jobName} Copy`,
    date: new Date().toLocaleString(),
  };

  setSavedJobs([duplicated, ...savedJobs]);
};

const exportCSV = () => { const headers = [ 'Job Name', 'Customer', 'Door Height', 'Door Width', 'Stile Width', 'Rail Width', 'Stile Length', 'Rail Length', 'Panel Width', 'Panel Height', 'Notes', 'Date' ];

const rows = savedJobs.map(job => [
  job.jobName,
  job.customer,
  job.doorHeight,
  job.doorWidth,
  job.stileWidth,
  job.railWidth,
  job.stileLength,
  job.railLength,
  job.panelWidth,
  job.panelHeight,
  job.notes,
  job.date
]);

const csvContent = [headers, ...rows]
  .map(e => e.join(','))
  .join('\n');

const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);
link.download = 'cutonce_jobs.csv';
link.click();

};

const projectList = ["All Projects", ...new Set(savedJobs.map(job => job.projectName).filter(Boolean))];

const filteredJobs = savedJobs.filter(job => { const matchesProject = selectedProject === "All Projects" || job.projectName === selectedProject; const searchTerm = search.toLowerCase(); const matchesSearch = job.jobName.toLowerCase().includes(searchTerm) || job.customer.toLowerCase().includes(searchTerm);

return matchesProject && matchesSearch;

});

return ( <div className="min-h-screen bg-gray-100 p-4 text-gray-900"> <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6">

<div className="bg-white rounded-3xl shadow-xl p-6 space-y-5">
      <div>
        <h1 className="text-3xl font-bold">Cut Once Carpentry</h1>
        <p className="text-gray-500">Door Calculator Pro</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <input
          className="p-4 rounded-2xl border text-lg"
          placeholder="Project"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
        />

        <input
          className="p-4 rounded-2xl border text-lg"
          placeholder="Job Name"
          value={jobName}
          onChange={(e) => setJobName(e.target.value)}
        />

        <input
          className="p-4 rounded-2xl border text-lg"
          placeholder="Customer"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <input
          type="number"
          className="p-4 rounded-2xl border text-xl"
          value={doorHeight}
          onChange={(e) => setDoorHeight(e.target.value)}
        />

        <input
          type="number"
          className="p-4 rounded-2xl border text-xl"
          value={doorWidth}
          onChange={(e) => setDoorWidth(e.target.value)}
        />
      </div>

      <div>
        <p className="font-semibold mb-2">Stile Width</p>
        <div className="grid grid-cols-4 gap-2">
          {sizeOptions.map(size => (
            <button
              key={size}
              onClick={() => setStileWidth(size)}
              className={`p-4 rounded-2xl font-bold ${stileWidth === size ? 'bg-black text-white' : 'bg-gray-200'}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="font-semibold mb-2">Rail Width</p>
        <div className="grid grid-cols-4 gap-2">
          {sizeOptions.map(size => (
            <button
              key={size}
              onClick={() => setRailWidth(size)}
              className={`p-4 rounded-2xl font-bold ${railWidth === size ? 'bg-black text-white' : 'bg-gray-200'}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <textarea
        className="w-full p-4 rounded-2xl border"
        rows="4"
        placeholder="Workshop notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <div className="bg-gray-50 rounded-3xl p-5 space-y-4 border">
        <h2 className="text-2xl font-bold">Calculated Sizes</h2>

        <div className="grid grid-cols-2 gap-4 text-lg">
          <div className="bg-white rounded-2xl p-4 shadow">
            <p className="text-gray-500">Stiles</p>
            <p className="text-2xl font-bold">{stileLength}mm</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow">
            <p className="text-gray-500">Rails</p>
            <p className="text-2xl font-bold">{railLength.toFixed(1)}mm</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow">
            <p className="text-gray-500">Panel Width</p>
            <p className="text-2xl font-bold">{panelWidth.toFixed(1)}mm</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow">
            <p className="text-gray-500">Panel Height</p>
            <p className="text-2xl font-bold">{panelHeight.toFixed(1)}mm</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={saveJob}
          className="bg-black text-white p-4 rounded-2xl text-lg font-bold"
        >
          Save Job
        </button>

        <button
          onClick={() => window.print()}
          className="bg-gray-700 text-white p-4 rounded-2xl text-lg font-bold"
        >
          Print Sheet
        </button>

        <button
          onClick={exportCSV}
          className="bg-gray-800 text-white p-4 rounded-2xl text-lg font-bold"
        >
          Export CSV
        </button>

        <button
          onClick={() => {
            const content = `CUT ONCE CARPENTRY

PROJECT: ${projectName} JOB: ${jobName} CUSTOMER: ${customer}

DOOR SIZE ${doorHeight}mm x ${doorWidth}mm

CUT LIST 2 x Stiles @ ${stileLength}mm 2 x Rails @ ${railLength.toFixed(1)}mm 1 x Panel @ ${panelWidth.toFixed(1)}mm x ${panelHeight.toFixed(1)}mm

NOTES ${notes}`;

const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${jobName || 'cut_sheet'}.txt`;
            link.click();
          }}
          className="bg-blue-700 text-white p-4 rounded-2xl text-lg font-bold"
        >
          Export Cut Sheet
        </button>
      </div>
    </div>

    <div className="bg-white rounded-3xl shadow-xl p-6">
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-gray-100 rounded-2xl p-4 text-center">
          <p className="text-sm text-gray-500">Total Jobs</p>
          <p className="text-2xl font-bold">{savedJobs.length}</p>
        </div>

        <div className="bg-gray-100 rounded-2xl p-4 text-center">
          <p className="text-sm text-gray-500">Latest Width</p>
          <p className="text-2xl font-bold">{doorWidth}mm</p>
        </div>

        <div className="bg-gray-100 rounded-2xl p-4 text-center">
          <p className="text-sm text-gray-500">Latest Height</p>
          <p className="text-2xl font-bold">{doorHeight}mm</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold">Saved Jobs & Project History</h2>
          <p className="text-gray-500">Search, reload, duplicate and export workshop jobs</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <input
          className="w-full p-4 rounded-2xl border"
          placeholder="Search jobs or customers"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="w-full p-4 rounded-2xl border"
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
        >
          {projectList.map(project => (
            <option key={project} value={project}>{project}</option>
          ))}
        </select>
      </div>

      <input
        className="hidden"
        placeholder="Search jobs or customers"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="space-y-4 max-h-[800px] overflow-auto pr-2">
        {filteredJobs.map(job => (
          <div key={job.id} className="border rounded-3xl p-5 bg-gray-50">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold">{job.jobName}</h3>
                <p className="text-gray-500">{job.customer}</p>
                {job.projectName && (
                  <p className="text-sm font-semibold text-gray-700">{job.projectName}</p>
                )}
                <p className="text-sm text-gray-400">{job.date}</p>
              </div>

              <button
                onClick={() => deleteJob(job.id)}
                className="text-red-500 font-bold"
              >
                Delete
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
              <div className="bg-white p-3 rounded-2xl">
                Door: {job.doorHeight} × {job.doorWidth}
              </div>

              <div className="bg-white p-3 rounded-2xl">
                Stile/Rail: {job.stileWidth}/{job.railWidth}
              </div>

              <div className="bg-white p-3 rounded-2xl">
                Rails: {job.railLength.toFixed(1)}mm
              </div>

              <div className="bg-white p-3 rounded-2xl">
                Panel: {job.panelWidth.toFixed(1)} × {job.panelHeight.toFixed(1)}
              </div>
            </div>

            {job.notes && (
              <div className="mt-3 bg-white rounded-2xl p-3 text-sm text-gray-700">
                {job.notes}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mt-4">
              <button
                onClick={() => loadJob(job)}
                className="bg-black text-white p-3 rounded-2xl font-bold"
              >
                Load Job
              </button>

              <button
                onClick={() => duplicateJob(job)}
                className="bg-gray-700 text-white p-3 rounded-2xl font-bold"
              >
                Duplicate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>

); }

/*

FINAL DEPLOYMENT STAGE

TO MAKE THIS A LIVE PHONE APP:

1. Create a free account at: https://vercel.com


2. Create a new React app using: https://vitejs.dev/


3. Replace the default App.jsx with this file.


4. Install Tailwind CSS.


5. Upload the project to Vercel.


6. Vercel automatically gives you a live website link.


7. Open the link on your phone.


8. Add to Home Screen:

iPhone: Share > Add to Home Screen

Android: Menu > Install App




======================================== RECOMMENDED FUTURE FEATURES

PDF cut sheets

Multi-door projects

Material optimiser

MDF sheet calculator

Spray booth tracker

Cloud backup

Customer database

CNC export sizes

Drawer box calculator

Face frame calculator

Voice input for workshop use

Barcode job tracking


======================================== BUSINESS BRANDING

Business: Cut Once Carpentry Location: Bromsgrove Service Type: Bespoke fitted furniture & cabinetry

======================================== END OF APP FILE

*/
