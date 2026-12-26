const translations=[
['Carousel · Venice Biennale 2025','Urban renewal / Tourism / Exhibition / History / Installation','I modeled the installation and helped translate the exhibition concept into a built work. I sourced materials, fabricated components and coordinated construction on site.'],
['Duonage Village Living Room','Rural renewal / Tourism / Community','I developed the structural concept and details through prototypes and digital simulations. I also coordinated site work, made construction tools, studied façade options and prepared construction drawings.'],
['Xunie','Art / New materials / Installation / Parametric design','I led a design-build research project exploring how robotics and 3D printing could shape earth into domes and spherical shells. The prototype tested how building materials could be reused.'],
['Floating Table','Furniture / Woodworking / Parametric design','I ran parametric simulations and completed all the woodworking by hand.'],
['Beiyang Chery AI Center','Headquarters / High-rise / Offices','I was responsible for two buildings on Plot D in the northern district, from concept and design development through preliminary design, contractor coordination, material selection and site quality checks. I also helped refine the urban design for the district.'],
['UnionPay Data Center · Expo Site','Headquarters / High-rise / Offices','I finalized curtain wall details and developed the interior design from concept through preliminary design.'],
['Shanghai Lausanne Hospitality School','Urban renewal / Education','I worked on the competition entry, led site planning and contributed to the concept. Later I developed restoration and renovation details for the existing buildings in phase one.'],
['Xuhui District Government Grounds','Urban renewal / Tourism / Public services','I independently developed the scheme, prepared approval submissions and produced construction drawings.'],
['Qinhuai Performing Arts Center','Tourism / Cultural architecture'],
['University Sports Hall','Sports / Timber construction'],
['School of Design','Education / Timber construction'],
['Woodwork','Woodworking / Construction']
]
const overviews=[
  "The installation introduces yaodong, the traditional cave dwellings of northwestern China, to a Western audience. A cinematic narrative traces their decline and revival as communities adapt them to contemporary cultural tourism.",
  "Research into local traditions of timber reuse informed a reinterpretation of vernacular timber framing. The structure reveals how wood is divided into progressively smaller elements. A timber façade hangs like a curtain, framing views of the valley for villagers and visitors gathered inside.",
  "We began by studying earthen masonry domes and how new construction techniques could expand the range of structural forms. We wanted a structure that could breathe, support life and return to the soil. After testing printed clay and new rammed earth mixes, we developed plantable earth blocks as habitats for butterflies and other insects. Weather and time gradually break down the structure until only soil remains.",
  "The regular tabletop appears to float above a seemingly random arrangement of supports. Their organic forms give the base a sense of movement. Parametric modelling and virtual reality guided the woodworking.",
  "Underground utilities divided the site into two triangular footprints. Cantilevers and suspended structures free up ground-level space for neighbours and create room for the company to showcase its work. Three vertical zones improve circulation in the tower. Two upper-level terraces face different directions, bringing city views to the workstations and giving the company a visible presence in the city.",
  "This supertall corporate headquarters stands at the heart of the central axis of the Shanghai World Expo site.",
  "The former Shanghai Business School campus contained many Soviet-style buildings. Although they had no protected heritage status, subsurface conditions and building regulations favoured retaining them. New materials and revised details improved thermal performance, and refurbished interiors accommodate the teaching needs of the new school.",
  "The protected Xuhui Monastery shaped the design. New and renovated buildings accommodate public services and reorganise the courtyards around the historic complex. Traditional local terrazzo gives the façades a texture that relates to their surroundings.",
  "A contemporary structure introduces a new architectural language into the old district. Setbacks make more space for public activities and invite residents to take part in the life of the centre.",
  "A low profile reduces the impact of the sports hall on nearby student residences. An elevated main floor opens up space for campus activities below, while timber gives the building a welcoming character.",
  "Timber framing creates generous, interconnected spaces on a hillside. The open plan allows teaching and experimental facilities to adapt to changing needs."
]
const englishProjects=projects.map(([d,pics],i)=>{
  if(i===12)return [{...d,标题:"Molly Tea Flagship Store · Shenzhen Bay Competition",关键词:"Retail / Landscape / Lightweight structures",建筑地点:"Shenzhen, China",单位:"Faculty of Architecture, The University of Hong Kong",设计简介:"The brief called for a series of inexpensive temporary structures for local brands on the waterfront lawn of Shenzhen Bay Park. The proposal takes its cue from the surrounding trees. Reclaimed timber from old buildings is restored and carved by robotic arm to form branching supports. A translucent inflatable canopy recalls both a tree crown and the foam on a cup of milk tea, giving the store a distinctive silhouette along the waterfront.",工作成就:"I designed the competition proposal and coordinated with the organisers."},pics.map(([src,label,w,h],j)=>[src,["Cover","Interior","Drawings","Elevation","Site","Robotic arm"][j],w,h])]
  const [标题,关键词,工作成就]=translations[i]
  const 建筑地点=i===11?'':['Venice, Italy','Duonage, Yunnan, China','Shanghai, China','Hong Kong, China'][i]||(i<8?'Shanghai, China':'Nanjing, China')
  const 单位=i<4?'Faculty of Architecture, The University of Hong Kong':i<8?'gmp Architects':''
  return [{标题,关键词,设计简介:overviews[i],时间:d.时间,建筑面积:d.建筑面积,建筑地点,团队:d.团队?.replaceAll('，',', '),设计:d.设计,单位,工作成就},pics]
})
