// Captured copy/images from reference/pages/*-desktop.json (local study clone).
export type Block =
 | {kind:'intro';paras:string[];image?:string}
 | {kind:'grid';title:string;paras:string[];items:string[]}
 | {kind:'centered';title:string;paras:string[]}
 | {kind:'split';title:string;paras:string[];items:string[];flipped?:boolean};
export type ListingItem={num:string;name:string;desc:string;href:string};
export type MatPage=
 | {kind:'listing';title:string;eyebrow:boolean;items:ListingItem[]}
 | {kind:'detail'|'sub';title:string;blocks:Block[]};
export const PAGES:Record<string,MatPage>={
 "index": {
  "kind": "listing",
  "title": "Material Technologies",
  "eyebrow": false,
  "items": [
   {
    "num": "01",
    "name": "Carbon-Carbon Composites",
    "desc": "FMI’s C/C supports numerous active defense programs, including strategic missile systems, defensive interceptor missiles, and hypersonic capable systems.",
    "href": "/material-technologies/carbon-carbon-composites"
   },
   {
    "num": "02",
    "name": "Ablative Composites",
    "desc": "Ablative composites materials play a critical role in protecting spacecraft during atmospheric re-entry.",
    "href": "/material-technologies/ablative-composites"
   },
   {
    "num": "03",
    "name": "Ceramic Matrix Composites",
    "desc": "Ceramic Matrix Composites (CMCs) are designed to replace refractory metals and other materials in high temperature applications where erosion or deformations are a concern.",
    "href": "/material-technologies/ceramic-matrix-composites"
   },
   {
    "num": "04",
    "name": "RF Transparent Composites",
    "desc": "RF Transparent Composites is a versatile material that plays a crucial role in defense, aerospace, and other industries.",
    "href": "/material-technologies/rf-transparent-composites"
   },
   {
    "num": "05",
    "name": "Refrasil® Silica Materials",
    "desc": "Refrasil® Silica Materials are high-purity, amorphous silica with the thermal performance of refractory materials.",
    "href": "/material-technologies/refrasil-silica-materials"
   },
   {
    "num": "06",
    "name": "Rayon-Based Carbon Phenolic Composites",
    "desc": "Rayon-Based Carbon Phenolic Composites are high-performance materials with excellent thermal stability and physical properties at extreme temperatures.",
    "href": "/material-technologies/rayon-based-carbon-fabric"
   },
   {
    "num": "07",
    "name": "Textile and Preform Solutions",
    "desc": "FMI offers several different textile and preform solutions from 2D and 3D woven fabrics to custom and braided preforms and fiber processing.",
    "href": "/material-technologies/textile-preform-solutions"
   }
  ]
 },
 "carbon-carbon-composites": {
  "kind": "detail",
  "title": "Carbon-Carbon Composites",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "Carbon-Carbon Composites (C/C) are manufactured in 2D, 2.5D, 3D and 4D orthogonal, and cylindrical reinforcement configurations to allow versatility in preform design, yielding and optimal engineered solution for end use. 4D billet design can be sized to optimize the best cost/usage and performance of the material. It can be tailored with multiple fiber types to design in specific performance requirement utilizing hybrid technology. FMI’s preform capability includes automated weaving and fiber stretch-breaking to produce desired performance with maximum efficiency. FMI’s C/C supports numerous active defense programs, including strategic missile systems, defensive interceptor missiles, and hypersonic capable systems. Key uses can be found in thermal protection and propulsion applications.",
     "FMI’s C/C supports numerous active defense programs, including strategic missile systems, defensive interceptor missiles, and hypersonic capable systems. Key uses can be found in thermal protection and propulsion applications."
    ],
    "image": "https://admin.fmi-industries.com/wp-content/uploads/2026/07/5Y9A3739-scaled-e1784567107871.jpg"
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Customized billet architectures and designs",
     "Fiber selection and geometric placement for intended application",
     "Low throat erosion characteristics",
     "Exceptional mechanical strength and stability at high temperatures",
     "Uniform Surface ablation during motor firings",
     "Stable performance in motor applications"
    ]
   },
   {
    "kind": "grid",
    "title": "Application & End Use",
    "paras": [],
    "items": [
     "Rocket Motor throats",
     "Leading Edges",
     "Nose tips",
     "Aeroshells and Acreage",
     "Test Fixtures",
     "Nozzle Exit Cones",
     "Aircraft brakes"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of choosing Carbon-Carbon Composites from FMI",
    "paras": [
     "Our Carbon-Carbon Composites have been the material choice for over 50 years and has been flight proven in a range of applications, making it a solution trusted by our customers. Offering a range of reinforcing fiber architectures and control of densification enables FMI to customize material designs for optimal performance and application. FMI’s carbon/carbon materials are distinguished by:"
    ],
    "items": [
     "Exceptional strength and stability at high temperatures",
     "Uniform and predictable ablation",
     "Highly characterized and well understood application performance"
    ],
    "flipped": false
   }
  ]
 },
 "ceramic-matrix-composites": {
  "kind": "detail",
  "title": "Ceramic Matrix Composites",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "Ceramic Matrix Composites (CMCs) are designed to replace refractory metals and other materials in high temperature applications where erosion or deformations are a concern. The materials are manufactured in net-shape and multi-directionally reinforced billet configurations to suit complex designs in a variety of propulsion and thermal protection applications. Carbon fiber preform and ceramic matrix systems offer an array of design parameters to yield optimal engineered solution for end use.",
     "CMCs have been successfully demonstrated in a number of applications, including the NASA Orion Launch Abort System Attitude Control Motor Pad Abort."
    ],
    "image": "https://admin.fmi-industries.com/wp-content/uploads/2026/07/5Y9A4003_Ceramic-Matrix-Composites_Internal-Materials-Page-scaled.png"
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Excellent Structural Performance",
     "Resistance to Thermal Shock",
     "Lower Density and Thermal Conductivity than Refractory Metals",
     "Environmental Barrier Coating provides Erosion and Oxidation Resistance at High Temperatures",
     "Maintains form in demanding operating environment",
     "Significant weight savings compared to refractory metals in similar application",
     "Protects actuators and control mechanisms"
    ]
   },
   {
    "kind": "grid",
    "title": "Application & End Use",
    "paras": [],
    "items": [
     "Propulsion and Divert and Attitude Control Systems",
     "Gas Flow Components",
     "Thermal Protection Systems and Thrust Control Flaps"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of choosing Ceramic Matrix Composites from FMI",
    "paras": [
     "FMI offers high performance CMC’s that are mature technologies (high TRL) and using advanced manufacturing capabilities (high MRL) in scaled production. These materials can be tailored for optimal performance in a range of high temperature applications. Environmental barrier coatings are also available to further enhance material performance. FMI’s Ceramic Matrix Composites are distinguished by:"
    ],
    "items": [
     "Superior resistance to thermal shock",
     "Excellent structural and or insulative performance",
     "Lower Density and Thermal Conductivity than Refractory Metals",
     "Non-ablating performance"
    ],
    "flipped": false
   }
  ]
 },
 "ablative-composites": {
  "kind": "detail",
  "title": "Ablative Composites",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "Ablative composites materials play a critical role in protecting spacecraft during atmospheric re-entry. Carbon phenolic ablators are part of a family of composite materials specifically engineered to sustain extreme heat while insulating the spacecraft’s structure and payload. Their performance is mission-proven and backed by decades of materials research and application in flight conditions.",
     "At FMI, our ablative composites technologies are widely used in the aerospace and defense sectors, where high thermal loads and mechanical stress demand the most reliable solutions. FMI provides the highest-performance ablators available, trusted by NASA and the space industry. Our materials are well-understood, extensively simulated, and supported by a robust database of established properties, making them the go-to choice for critical space applications."
    ],
    "image": "https://admin.fmi-industries.com/wp-content/uploads/2026/07/5Y9A4415_Ablative-Composites_-Internal-Materials-Page-scaled.jpg"
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [
     "FMI manufactures a diverse range of advanced, low thermal conductivity ablative composites materials. These products are available in various configurations and can be tailored by thickness, geometry, size, and design architecture based on customer requirements. This level of customization supports new product development and integration into diverse spacecraft systems. FMI maintains CUI/ITAR-controlled material property databases for design purposes."
    ],
    "items": [
     "PICA (phenolic infused carbon ablator)",
     "C-PICA (conformal PICA)",
     "HEEET (heatshield for extreme environment entry technology)",
     "3MDCP (3D medium-density carbon phenolic)",
     "Carbon Phenolic Frusta & Structures"
    ]
   },
   {
    "kind": "grid",
    "title": "Applications & End Use",
    "paras": [
     "Our ablators are engineered to withstand the harshest environmental conditions, including the intense thermal and mechanical stresses of space and re-entry flight profiles. FMI’s ablative composites materials are primarily used in heatshields for atmospheric re-entry, where they face high heat flux and extreme temperatures. These materials have been successfully used in numerous high-profile NASA missions, including:"
    ],
    "items": [
     "Stardust",
     "Mars Science Laboratory",
     "OSIRIS-REx",
     "Mars 2020 Perseverance Rover",
     "Dragonfly (July 2028 launch)"
    ]
   },
   {
    "kind": "split",
    "title": "Manufacturing Capabilities",
    "paras": [
     "We offer prototype fabrication for all ablator products and in-house high-temperature testing capabilities up to 5,000 °F. These capabilities support custom product development programs from concept through final delivery. FMI uses a variety of advanced manufacturing techniques to produce high-performance ablative composites materials, including:"
    ],
    "items": [
     "Manufacturing of PICA billets",
     "Weaving of textile-based TPS",
     "Net-shaped processing",
     "CNC machining of precision parts"
    ],
    "flipped": false
   }
  ]
 },
 "rf-transparent-composites": {
  "kind": "detail",
  "title": "RF Transparent Composites",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "RF Transparent Composites are a versatile material that plays a crucial role in defense, aerospace, and other industries. Our RF Transparent Composites offerings are qualified and flight-proven in multiple DoD programs, making them the optimal choice for high-speed, high-stakes applications and ideal for defense manufacturing. They are also known for their high durability and ability to resist high heat. They ensure dependable impact resistance and resistance to compression, which is critical for maintaining performance in harsh or demanding environments."
    ]
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Exceptional thermal shock resistance",
     "Low thermal expansion",
     "Low dielectric loss at high frequencies"
    ]
   },
   {
    "kind": "centered",
    "title": "Applications & End Use",
    "paras": [
     "FMI’s RF Transparent Composites materials are primarily used in antenna windows for defense applications, offering full customization in terms of size, shape, and thickness. We can also manufacture these advanced composites to meet unique system and component requirements, such as those found in reentry weapon systems and satellite communication systems.",
     "Additionally, FMI RF Transparent Composites materials can be used in heat shields for a range of critical equipment, including hypersonic vehicles and defensive interceptor missiles. These high-performance components are specifically engineered to endure extreme re-entry conditions involving exposure to high pressures, thermal shock, and high heat flux levels."
    ]
   },
   {
    "kind": "grid",
    "title": "Manufacturing Capabilities",
    "paras": [],
    "items": [
     "Manufacturing of billets",
     "Weaving of textile-based TPS",
     "Forming and machining"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of Choosing RF Transparent Composites Materials From FMI",
    "paras": [
     "Our materials are highly adaptable, enabling our expert teams to address complex geometries and extreme mechanical and thermal operating requirements. We utilize in-house processes such as custom forming techniques, automated CNC machining, and automated CMM inspection to support the repeatability and precision of our RF Transparent Composites products. FMI’s RF Transparent Composites materials are distinguished by:"
    ],
    "items": [
     "High performance and durability",
     "High purity and optical transparency",
     "Advanced manufacturing readiness (high MRL)"
    ],
    "flipped": false
   },
   {
    "kind": "centered",
    "title": "High-Performance RF Transparent Composites From FMI.",
    "paras": [
     "With a proven track record in spaceflight and a commitment to innovation, FMI delivers RF Transparent Composites materials that match the performance demands of the defense sector. Whether you’re developing hypersonic vehicles or require a custom solution for extreme thermal conditions, our team is ready to support your project."
    ]
   }
  ]
 },
 "refrasil-silica-materials": {
  "kind": "detail",
  "title": "Refrasil® Silica Materials",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "Refrasil® Silica Materials are high-purity, amorphous silica with the thermal performance of refractory materials. Designed for industrial, aerospace, and defense applications, Refrasil® products provide continuous protection up to 1800°F with excursion use temperatures up to 2300°F. FMI’s ability to transform conventional glass materials into high-purity silica creates a range of product offerings that can be tailored to specific applications."
    ]
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Woven fabric, needled felt, continuous filament yarn, and chopped fiber options",
     "Excellent insulation performance in extreme environments",
     "Customizable coatings for enhanced properties",
     "Exceptional mechanical strength at high temperatures",
     "Reduced thermal conductivity for tight tolerance motor applications",
     "Reliable performance over a range of applications"
    ]
   },
   {
    "kind": "grid",
    "title": "Applications and End Use",
    "paras": [],
    "items": [
     "Rocket motor components",
     "High-temperature ablative applications",
     "Thermal insulation for industrial applications",
     "Welding blankets and thermal barriers",
     "Braided insulation components"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of Choosing Silica Materials from FMI",
    "paras": [
     "Our Refrasil® Silica Materials have served as a proven solution for insulation and ablative performance for over 50 years. Offering a wide range of product options, FMI can recommend a material solution to optimize performance and meet your specific needs. Our Refrasil® Silica Materials offer:"
    ],
    "items": [
     "Fabric solutions over a range of thicknesses and areal weights",
     "Customizable coatings for improved performance and abrasion resistance",
     "Reliable performance in demanding applications"
    ],
    "flipped": false
   }
  ]
 },
 "rayon-based-carbon-fabric": {
  "kind": "detail",
  "title": "Rayon-Based Carbon Phenolic Composites",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "Rayon-Based Carbon Fabric is a high-performance material with excellent thermal stability and physical properties at extreme temperatures. FMI combines our Rayon-Based Carbon Fabric with phenolic resin systems to produce high performing Carbon Phenolic Composites. Our material solutions offer outstanding ablative and insulation performance due to their low thermal conductivity and advanced thermophysical properties. FMI’s Rayon-Based Carbon Phenolic Composites are designed for rocket motor nozzle and re-entry applications, targeting enhanced ablative performance over a range of thermal environments."
    ]
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Conical and non-conical tape wrapped architectures",
     "Hydroclave and autoclave curing techniques",
     "High-purity carbon fabric reinforcement using various rayon-based precursors",
     "Range of resin systems to optimize char yield and ablative performance",
     "Enhanced fiber-to-resin interaction to minimize ply lifting behavior",
     "Reliable performance over a range of applications"
    ]
   },
   {
    "kind": "grid",
    "title": "Applications and End Use",
    "paras": [],
    "items": [
     "Tape-wrapped carbon phenolic ablatives",
     "Rocket motor nozzles and components",
     "Acreage coverage for reentry applications",
     "High-temperature tooling and fixtures",
     "Thermal insulation for industrial applications"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of Choosing Rayon-Based Carbon Phenolic Composites from FMI",
    "paras": [
     "Our Rayon-Based Carbon Phenolic Composites have served as a proven solution for rocket motor nozzle and re-entry applications for over 50 years. Offering a range of fabric reinforcements, phenolic resin systems, and composite manufacturing techniques, FMI can recommend a material solution to optimize performance and meet your specific needs. Our Rayon-Based Carbon Phenolic Composites offer:"
    ],
    "items": [
     "Range of fabric reinforcements, phenolic resin systems, and composite manufacturing techniques",
     "Excellent ablation properties and minimized ply lifting behavior",
     "Reliable performance in extreme thermal environments"
    ],
    "flipped": false
   }
  ]
 },
 "textile-preform-solutions": {
  "kind": "listing",
  "title": "Textile & Preform Solutions",
  "eyebrow": true,
  "items": [
   {
    "num": "01",
    "name": "2D Woven Fabrics",
    "desc": "FMI Textiles produces 2D woven fabrics and tapes ranging from 1 inch wide up to 70 inches wide.",
    "href": "/material-technologies/textile-preform-solutions/2d-woven-fabrics"
   },
   {
    "num": "02",
    "name": "3D Woven Fabrics and Billets",
    "desc": "FMI produces 3D woven fabrics and billets ranging from 0.1 inches thick and 70 inches wide in roll form up to 3+ inches thick x 54 inches wide in billet form.",
    "href": "/material-technologies/textile-preform-solutions/3d-woven-fabrics-billets"
   },
   {
    "num": "03",
    "name": "Custom Preforms",
    "desc": "FMI leverages its wide range of textile processing capabilities to make near net shape preforms that incorporate specific design and performance characteristics to cost effectively meet our customers highest expectations",
    "href": "/material-technologies/textile-preform-solutions/custom-preforms"
   },
   {
    "num": "04",
    "name": "Braided Preforms",
    "desc": "FMI Textiles has an extensive background in design and fabrication of braided structures for composite applications.",
    "href": "/material-technologies/textile-preform-solutions/braided-preforms"
   },
   {
    "num": "05",
    "name": "Complimentary Textile and Preform Solutions",
    "desc": "FMI has an array of complimentary textile and preform solutions which have been applied in industry for such applications as Carbon-Carbon Composites brake pads, low di-electric radomes and aircraft engine containment.",
    "href": "/material-technologies/textile-preform-solutions/complimentary-textile-preform-sol"
   },
   {
    "num": "06",
    "name": "Fiber Processing",
    "desc": "FMI produces custom yarn formats from carbon or ceramic fibers via twisting, plying and serving.",
    "href": "/material-technologies/textile-preform-solutions/fiber-processing"
   }
  ]
 },
 "textile-preform-solutions/2d-woven-fabrics": {
  "kind": "sub",
  "title": "2D Woven Fabrics",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "FMI Textiles produces 2D woven fabrics and tapes ranging from 1 inch wide up to 70 inches wide. Traditional weaves such as plain weave, twill, 5HS and others are available as well as customized widths, areal weights and architectures. Fiber types include standard and high modulus carbon fibers, ceramic fibers, E-Glass, S-Glass, aramid, and other specialty fibers as well as customized hybrids. Applications and customers include aerospace, industrial composite part fabricators, distributors and end-users including pre-preggers, sporting goods manufacturers, industrial manufacturers, aerospace manufacturers, and others."
    ],
    "image": "https://admin.fmi-industries.com/wp-content/uploads/2026/08/2d-fabric-closeup-scaled.jpg"
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Standard and custom widths",
     "Standard and custom weaves",
     "Carbon, glass, aramid and ceramic fabrics"
    ]
   },
   {
    "kind": "grid",
    "title": "Application & End Use",
    "paras": [],
    "items": [
     "Composite lay-ups for aerospace",
     "Composite lay-ups for non-aerospace"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of choosing 2D Woven Fabrics from FMI",
    "paras": [
     "Our composite producing customers value the quality and service provided in supply of the wide range of 2D woven fabrics. Our internal process and application engineering experts are an additional resource for selection of the appropriate textile solutions. FMI’s 2D Woven Fabrics are distinguished by:"
    ],
    "items": [
     "Standard and custom widths",
     "Standard and custom weaves",
     "Carbon, glass, aramid and ceramic fabrics"
    ],
    "flipped": false
   }
  ]
 },
 "textile-preform-solutions/3d-woven-fabrics-billets": {
  "kind": "sub",
  "title": "3D Woven Fabrics & Billets",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "FMI produces 3D woven fabrics and billets ranging from 0.1 inches thick and 70 inches wide in roll form up to 3+ inches thick x 54 inches wide in billet form. Our array of 3D weaving looms utilize computer-controlled Jacquard weaving technology combined with proprietary 3D loom designs enabling perhaps the widest and thickest 3D preform weaving capacity in the industry. Applications are diverse and include E-Glass and S-Glass billets for the fracking industry, hybridized composite armor, thinner 3D carbon fabrics for inflatable structures on the international space station, and fine carbon fiber structures for thermal protection systems (3D-TPS) applicable to next generation re-entry and hypersonic vehicles."
    ],
    "image": "https://admin.fmi-industries.com/wp-content/uploads/2026/07/3D_Woven_Fabrics_and_Billets_Internal-Materials-Page.jpg"
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Hybridized designs",
     "Integrally woven thickness taper",
     "Tailored fiber volume and orientation",
     "Delamination resistance",
     "Damage tolerance",
     "Controlled ablation",
     "Reduced part count",
     "Fast wet out"
    ]
   },
   {
    "kind": "grid",
    "title": "Application & End Use",
    "paras": [],
    "items": [
     "Thermal Protection Systems (TPS)",
     "Structural and applique composite armor",
     "Frack plugs"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of choosing 3D Woven Fabrics & Billets from FMI",
    "paras": [
     "Our weaving technology and proprietary loom designs enable the widest and thickest 3D preform capacity in the industry. Our textile expertise can help deliver complex 3D preforms delivering simplified designs and optimal application performance. FMI’s 3D Woven Fabrics & Billets are distinguished by:"
    ],
    "items": [
     "Complex 3D preforms",
     "Hybridized designs utilizing a variety of fibers",
     "Integrally woven thickness taper",
     "Tailored fiber volume and orientation"
    ],
    "flipped": false
   }
  ]
 },
 "textile-preform-solutions/custom-preforms": {
  "kind": "sub",
  "title": "Custom Preforms",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "FMI leverages its wide range of textile processing capabilities to make near net shape preforms that incorporate specific design and performance characteristics to cost effectively meet our customers highest expectations. These preforms could utilize 2D woven fabrics, 3D woven structures, braided components, stitching or combinations thereof."
    ],
    "image": "https://admin.fmi-industries.com/wp-content/uploads/2026/08/Extrusion-scaled.jpg"
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Near net shape preforms",
     "Application specific design and performance characteristics",
     "Can be made from Carbon, Glass, Ceramic or Aramid fibers"
    ]
   },
   {
    "kind": "grid",
    "title": "Application & End Use",
    "paras": [],
    "items": [
     "NNS preforms for Aircraft Engine PMC applications",
     "NNS preforms for Phenolic and C-C missile and space TPS components",
     "NNS preforms for Aircraft, UAV and Satellite components",
     "NNS preforms for Military Vehicle and Ship structures",
     "NNS preforms for Ceramic Matrix Composites in Aircraft Engine and Nuclear applications",
     "NNS preforms for Metal Matrix Composite applications"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of choosing Custom Preforms from FMI",
    "paras": [
     "Our products are distinguished by their ability to harness a comprehensive suite of textile processing technologies to deliver near net shape preforms tailored to exacting design and performance specifications. We create solutions that are not only technically advanced but also cost-effective—consistently exceeding our customers’ highest expectations. FMI’s Custom Preforms are distinguished by:"
    ],
    "items": [
     "Near net shape preforms",
     "Application specific design and performance characteristics",
     "Can be made from Carbon, Glass, Ceramic or Aramid fibers"
    ],
    "flipped": false
   }
  ]
 },
 "textile-preform-solutions/braided-preforms": {
  "kind": "sub",
  "title": "Braided Preforms",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "FMI Textiles has an extensive background in design and fabrication of braided structures for composite applications. Our array of braiding machines ranges from 8 carrier to 288 carrier capacity with capability to fabricate biaxial and triaxial sleeving as well as over-braided mandrels for subsequent composite processing. Our proprietary carrier technology has been developed specifically for high modulus carbon and ceramic fibers. Our unique 3D braiding technology enables multilayer braided structures with through thickness reinforcement between each layer."
    ],
    "image": "https://admin.fmi-industries.com/wp-content/uploads/2026/07/5Y9A3992-scaled.jpg"
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Over-braided mandrels for RTM, C-C, SiC-SiC",
     "Tailored fiber volume and orientation",
     "Conformable to complex geometries",
     "Tailored fiber volumes and fiber orientation(s)",
     "Tubular cross-sections with through thickness reinforcement (3D braid variant)",
     "Braided sleeving, cords and seals"
    ]
   },
   {
    "kind": "grid",
    "title": "Application & End Use",
    "paras": [],
    "items": [
     "Nozzles, frustums and exit cones",
     "Airfoils and seal segments for aircraft engines",
     "Rope seals",
     "Gap fillers for composite lay-ups",
     "Ducts, tubes and rods",
     "Divert and attitude control systems"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of choosing Braided Sleeves and Preforms from FMI",
    "paras": [
     "Our team of experts have an extensive background in design and fabrication of braided structures for composite applications. We are able to produce braids using a range of different fiber types including SIC and Carbon fibers. FMI’s Braided Sleeves and Preforms are distinguished by:"
    ],
    "items": [
     "Braided sleeves and over-braided mandrels for RTM, C-C, SiC-SiC",
     "Conformable to complex geometries",
     "Tailored fiber volume and orientation",
     "Manufactured in a broad range of custom sizes"
    ],
    "flipped": false
   }
  ]
 },
 "textile-preform-solutions/complimentary-textile-preform-sol": {
  "kind": "sub",
  "title": "Complimentary Textile & Preform Solutions",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "FMI has an array of complimentary textile and preform solutions which have been applied in industry for such applications as Carbon-Carbon Composites brake pads, low di-electric radomes and aircraft engine containment. FMI’s proprietary stitching process is capable of reinforcing complex preform geometries and fiber orientations not feasible with traditional 3D weaving and braiding processes. FMI’s based yarn manufacturing facility provides a domestic supply base for engineered yarns used in legacy and next generation C-C material systems for hypersonic applications."
    ],
    "image": "https://admin.fmi-industries.com/wp-content/uploads/2026/08/Polar-weave-formed.jpg"
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Polar woven fabrics",
     "Contour shaped fabrics",
     "Custom engineered yarns",
     "Stitching of thick-wall structures"
    ]
   },
   {
    "kind": "grid",
    "title": "Application & End Use",
    "paras": [],
    "items": [
     "Engine containment and fan cases",
     "Thermal protection system (TPS) for NASA Mars Sample Return (MSR)",
     "Thermal protection system for hypersonic vehicles"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of choosing Complimentary Textile and Preform Solutions from FMI",
    "paras": [
     "In order to provide custom textile solutions for our customers FMI offers complimentary textile capabilities including polar weaving, stitching, complex orientation weaving, and fiber processing. These capabilities offer additional opportunities to deliver optimal solutions for your projects. FMI’s Complimentary Textile and Preform Solutions are distinguished by:"
    ],
    "items": [
     "Polar woven fabrics",
     "Contour shaped fabrics",
     "Custom engineered yarns",
     "Stitching of thick-wall structures"
    ],
    "flipped": true
   }
  ]
 },
 "textile-preform-solutions/fiber-processing": {
  "kind": "sub",
  "title": "Fiber Processing",
  "blocks": [
   {
    "kind": "intro",
    "paras": [
     "FMI produces custom yarn formats from carbon or ceramic fibers via twisting, plying and serving. We also convert continuous carbon and/or Oxidized Polyacrylonitrile Fiber (OPF) into stretch broken yarns. These stretch broken yarns are used to reduce thermal conductivity, increase interlaminar properties and enhance conformability."
    ],
    "image": "https://admin.fmi-industries.com/wp-content/uploads/2026/10/Fiber-Processing_Web.png"
   },
   {
    "kind": "grid",
    "title": "Product Details",
    "paras": [],
    "items": [
     "Custom twisted, plied or served yarns to enhance downstream processability",
     "Stretch broken yarns to create specific performance enhancements",
     "Homogeneous or blended materials"
    ]
   },
   {
    "kind": "grid",
    "title": "Application & End Use",
    "paras": [],
    "items": [
     "Twisted and plied yarns for 3D weaving and braiding applications",
     "Served ceramic yarns for enhanced processability",
     "Stretch broken yarns for ablative composites and Carbon-Carbon Composites applications"
    ]
   },
   {
    "kind": "split",
    "title": "Advantages of choosing Fiber Processing from FMI",
    "paras": [
     "What truly differentiates our products is the ability to engineer custom yarn formats from carbon and ceramic fibers through our advanced techniques. These capabilities allow us to deliver highly tailored solutions that meet the most demanding performance requirements across a wide range of applications. FMI’s Fiber Processing is distinguished by:"
    ],
    "items": [
     "Custom twisted, plied or served yarns to enhance downstream processability",
     "Stretch broken yarns to create specific performance enhancements",
     "Homogeneous or blended materials"
    ],
    "flipped": false
   }
  ]
 }
};
