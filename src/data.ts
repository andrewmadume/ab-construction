export const image = (name: string) => `${import.meta.env.BASE_URL}images/${name}.jpg`;
export const services = [
 ['residential','Residential construction','Homes built around the way you live.','Standalone homes|Luxury homes|Townhouses and duplexes|Apartments and residential estates|Housing developments','residential'],
 ['commercial','Commercial construction','Spaces that help business move forward.','Office buildings|Retail outlets|Business complexes|Corporate buildings|Commercial property developments','commercial'],
 ['shopping-malls','Shopping mall development','Connected places for retail and community.','Shopping centres|Retail shells|Circulation and common areas|Parking and access|Tenant coordination','commercial'],
 ['high-rise','High-rise construction','A considered approach to building upwards.','Multi-storey developments|Concrete and steel structures|High-rise residences|Commercial towers|Multi-level parking','hero'],
 ['industrial','Industrial construction','Practical facilities designed for productivity.','Factories|Warehouses|Manufacturing facilities|Workshops|Distribution centres','industrial'],
 ['roads','Roads & highways','Connecting people, places and possibilities.','Road construction|Rehabilitation and resurfacing|Highway development|Road drainage|Earthworks and maintenance','roads'],
 ['bridges','Bridge construction','Infrastructure that brings communities together.','Road bridges|Pedestrian crossings|Concrete structures|Steel structures|Bridge rehabilitation','bridge'],
 ['civil','Civil engineering','Strong foundations for lasting development.','Site preparation|Excavation and earthworks|Foundations|Drainage and stormwater|Retaining walls and concrete works','civil'],
 ['structural','Structural construction','Precision at the heart of every structure.','Reinforced concrete|Steel structures|Structural coordination|Foundations|Building frames','hero'],
 ['renovations','Building renovations','A new chapter for existing spaces.','Extensions|Refurbishment|Interior improvements|Exterior improvements|Construction maintenance','residential'],
 ['property','Property development','Turning a site into a considered development.','Feasibility coordination|Residential developments|Commercial developments|Infrastructure planning|Delivery coordination','commercial'],
 ['management','Project management','Clarity and coordination from start to finish.','Scope definition|Programme coordination|Budget planning|Quality coordination|Inspection and handover','team'],
].map(([slug,title,description,scope,img])=>({slug,title,description,scope:scope.split('|'),image:img}));
export const projects = [
 {slug:'modern-residence',title:'Modern residential living',category:'Residential',image:'residential',description:'An illustrative contemporary home with open living spaces and carefully considered outdoor areas.'},
 {slug:'business-centre',title:'A new perspective on business',category:'Commercial',image:'commercial',description:'An illustrative office development exploring a flexible workplace and a confident architectural identity.'},
 {slug:'urban-tower',title:'Building a new skyline',category:'High-Rise',image:'hero',description:'An illustrative multi-storey development showing the scale of structural construction.'},
 {slug:'regional-connections',title:'Connecting the region',category:'Roads',image:'roads',description:'An illustrative road corridor highlighting earthworks, drainage and durable road surfaces.'},
 {slug:'industrial-space',title:'Space for industry to grow',category:'Industrial',image:'industrial',description:'An illustrative warehouse and logistics facility with practical service access.'},
 {slug:'bridge-infrastructure',title:'Bringing places together',category:'Bridges',image:'bridge',description:'An illustrative bridge concept exploring transport connectivity and structural coordination.'},
 {slug:'retail-destination',title:'A place to meet and shop',category:'Shopping Centres',image:'commercial',description:'An illustrative retail development with adaptable commercial spaces.'},
 {slug:'site-foundations',title:'From the ground up',category:'Civil Engineering',image:'civil',description:'An illustrative site preparation and foundation works project.'},
 {slug:'home-transformation',title:'Reimagining an existing home',category:'Renovations',image:'residential',description:'An illustrative refurbishment and extension, showing possibilities for existing spaces.'},
];
export const categories=['All projects','Residential','Commercial','High-Rise','Industrial','Shopping Centres','Roads','Bridges','Civil Engineering','Renovations'];
export const steps=[['Initial consultation','We listen to your ideas, priorities and project requirements.'],['Site assessment','We review the location, access and site conditions.'],['Planning & design','We coordinate scope, budgets and construction plans.'],['Construction & execution','We coordinate works with a focus on quality and safety.'],['Inspection & handover','We complete relevant inspections and prepare the finished project for handover.']];
export const values=['Integrity','Quality','Professionalism','Safety','Innovation','Accountability','Reliability','Customer satisfaction'];
export const faqs=[
 ['What construction services does AB Construction provide?','Our service areas include residential, commercial and industrial construction, renovations, property development, project management and infrastructure works. Each scope is reviewed before acceptance.'],
 ['Does the company build residential houses?','Yes. Discuss standalone houses, townhouses, apartment developments, extensions and renovations with our team.'],
 ['Does AB Construction undertake commercial projects?','Our commercial scope includes office buildings, retail spaces, business complexes and commercial property developments.'],
 ['Can the company construct shopping centres and malls?','Shopping centre and mall proposals can be discussed through a project enquiry, including building works, access and infrastructure requirements.'],
 ['Does AB Construction undertake high-rise developments?','High-rise proposals require a technical assessment, qualified professional coordination and relevant approvals before a scope can be confirmed.'],
 ['Does the company provide road and bridge construction services?','Road and bridge works are service areas. Delivery depends on the specific scope, technical capability, authorisations and project requirements.'],
 ['Does AB Construction offer construction project management?','Yes. Project coordination can cover scope, scheduling, budgeting, quality coordination and handover.'],
 ['How can I request a construction quotation?','Complete the project enquiry form with your location, scope and any available drawings. Delivery through this website will be enabled when the enquiry backend is configured.'],
 ['Can I request a site assessment?','Include a request for a site assessment in your project brief. Availability and arrangements must be confirmed by the team.'],
 ['Which locations does AB Construction serve?','The company is based in Harare and serves Zimbabwe, with regional opportunities assessed on a project basis.'],
 ['Does the company undertake renovations and extensions?','Yes. Share the existing building condition and your proposed improvements to begin a scope review.'],
 ['Can businesses request large-scale construction projects?','Yes. Submit the project requirements for an assessment of scope, resources, technical needs and programme.'],
];
