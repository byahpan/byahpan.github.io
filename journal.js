(() => {
  'use strict';
  const base = 'assets/journal/';
  const photo = (file, note) => ({src:base+file,note});
  const other = (src,note) => ({src,note});
  // Explicit JPEG posters work even when iOS delays video decoding until a tap.
  const videoSizes = {"uga-motion-demo.mp4":[720,404],"uga-field-demo.mp4":[720,404],"film-demo3.mp4":[720,540],"film-demo.mp4":[960,720],"mini-tv-full-demo.mp4":[960,540],"eco-demo2.mp4":[720,404],"eco-demo1.mp4":[720,404],"eco-demo3.mp4":[720,404],"solar-demo2.mp4":[720,404],"solar-demo1.mp4":[720,404],"rc-clip-8759.mp4":[720,404],"rc-clip-8765.mp4":[720,404],"rc-clip-8789.mp4":[720,404],"rc-clip-8794.mp4":[720,404],"vex-team-alternate.mp4":[960,540]};
  const video = (file,note) => ({src:base+file,poster:base+file.replace(/\.mp4$/i,'-poster.jpg'),size:videoSizes[file],note,video:true});
  const collage = (title, ...media) => ({type:'collage',title,media});
  const notes = (title, text, points, note) => ({type:'text',title,text,points,note});
  const books = {
/* ELECTRICAL-TESTING:book:START */
    electricaltest: [
      notes('Engineering test workflow','A repeatable process for checking a circuit against its expected electrical behavior.',[
        '**Design:** Draw the circuit and identify its measurement nodes.',
        '**Calculate:** Predict equivalent inductance, damping, frequency and time constants.',
        '**Simulate:** Apply a square-wave input and inspect transients in NI Multisim.',
        '**Build:** Assemble the documented RLC circuit on a breadboard.',
        '**Measure:** Capture input and response using an oscilloscope.',
        '**Compare:** Check theory, simulation and physical waveform behavior.',
        '**Conclude:** Identify limitations and plan quantitative follow-up tests.'
      ],''),
      collage('Lab 9 · RL circuit design',
        photo('electrical-testing/lab9-schematic.png','Three RL branches with 1 kΩ resistors; 1 mH inductors arranged in parallel, alone and in series.')),
      collage('Lab 9 · Simulated transients',
        photo('electrical-testing/lab9-oscilloscope.png','NI Multisim virtual Tektronix scope: input and three node responses, 200 ms/div.')),
      {type:'blueprint',title:'Lab 9 · Equivalent inductance',entries:[
        {label:'Three parallel inductors',formula:'L_eq = 1 mH / 3 = 0.333 mH',text:'τ = L_eq / R = 0.333 µs (R = 1 kΩ).'},
        {label:'Single inductor',formula:'L_eq = 1 mH',text:'τ = 1 µs.'},
        {label:'Three series inductors',formula:'L_eq = 3 × 1 mH = 3 mH',text:'τ = 3 µs. The 200 ms/div capture is too broad to resolve these time constants.'}
      ]},
      collage('Lab 10 · Engineering notebook',
        photo('electrical-testing/lab10-notebook.jpg','Original handwritten RLC calculations from the Lab 10 presentation. Open the image for detail.')),
      {type:'blueprint',title:'Lab 10 · Damping predictions',entries:[
        {label:'Nominal series RLC model',formula:'L = 10 mH; C = 40 nF',text:'The capacitor-node voltage is compared with a square-wave input.'},
        {label:'Natural frequency',formula:'ω₀ = 1 / √(LC) = 50,000 rad/s',text:'Damping coefficient α = R / (2L).'},
        {label:'Critical resistance',formula:'Rcrit = 2√(L/C) = 1,000 Ω',text:'α = ω₀ is critical damping; α < ω₀ is underdamping. The exponential decay envelope has τ = 1/α.'}
      ]},
      {type:'electrical-table',title:'Lab 10 · Calculated results',
       columns:['R (Ω)','α (s⁻¹)','ζ','τ (µs)','Damping'],
       rows:[['1,000','50,000','1.00','20','Critical'],['500','25,000','0.50','40','Under'],['200','10,000','0.20','100','Under'],['100','5,000','0.10','200','Under']],
       explanation:'Ideal series RLC model using 10 mH and 40 nF. ζ = α/ω₀. The calculated τ is the decay-envelope time constant, not a measured settling time.'},
      collage('Lab 10 · 1 kΩ',
        photo('electrical-testing/lab10-1k-schematic.png','1 kΩ · critically damped · τ = 20 µs (ideal).'),
        photo('electrical-testing/lab10-1k-rise.png','Simulated rising edge: smooth response.'),
        photo('electrical-testing/lab10-1k-fall.png','Simulated falling edge: no ringing.')),
      collage('Lab 10 · 500 Ω',
        photo('electrical-testing/lab10-500-schematic.png','500 Ω · underdamped · τ = 40 µs (ideal).'),
        photo('electrical-testing/lab10-500-rise.png','Simulated rising edge: overshoot.'),
        photo('electrical-testing/lab10-500-fall.png','Simulated falling edge: undershoot.')),
      collage('Lab 10 · 200 Ω',
        photo('electrical-testing/lab10-200-schematic.png','200 Ω · underdamped · τ = 100 µs (ideal).'),
        photo('electrical-testing/lab10-200-rise.png','Simulated rising edge: decaying oscillation.'),
        photo('electrical-testing/lab10-200-fall.png','Simulated falling edge: decaying oscillation.')),
      collage('Lab 10 · 100 Ω',
        photo('electrical-testing/lab10-100-schematic.png','100 Ω · underdamped · τ = 200 µs (ideal).'),
        photo('electrical-testing/lab10-100-rise.png','Simulated rising edge: persistent ringing.'),
        photo('electrical-testing/lab10-100-fall.png','Simulated falling edge: persistent ringing.')),
      collage('Lab 10 · Physical assembly',
        photo('electrical-testing/lab10-breadboard.jpg','100 Ω nominal RLC breadboard and oscilloscope probes, documented in the lab presentation.')),
      collage('Lab 10 · Bench instrumentation',
        photo('electrical-testing/lab10-keysight.jpg','Physical Keysight DSOX1102G oscilloscope: captured input and damped output waveform. Open image to inspect the display.')),
      collage('100 Ω · Simulation vs. bench',
        photo('electrical-testing/lab10-100-rise.png','Multisim simulated capacitor-node response: ringing after the rising edge.'),
        photo('electrical-testing/lab10-keysight.jpg','Physical measurement: damped overshoot and ringing are also visible. Test settings differ; comparison is qualitative.')),
      notes('Validation and conclusions','The Lab 10 simulation shows increasing ringing as resistance decreases. The physical 100 Ω circuit also exhibited a damped oscillatory response; the input trace was not perfectly square.',[
        '**Verified:** Four nominal RLC configurations in simulation; physical bench evidence for the 100 Ω case only.',
        '**Limitations:** Without exported traces and measured component values, the comparison is qualitative.',
        '**Next tests:** Measure R, L and C. Match probe and input settings, export the traces and compare overshoot, period and decay with theory.'
      ],'')
    ],
/* ELECTRICAL-TESTING:book:END */

    gaming:[collage('PIC18 course platform',photo('pic18-reference.png','PIC18F47Q84 package illustration. See the course repository for the KiCad schematic and PCB layout.')),notes('Integration and testing','The coursework combined display, memory, sound and input peripherals.',['Configure SPI and MCU peripherals in MPLAB X.','Proposed test: write a known value to EEPROM, restart the board and compare the readback. Record the SPI transfer separately.'],'Fall 2026')],
    vision: [
      collage('Comparing the circuit boards',
        other('vision-lab/static/reference.jpg','Reference PCB'),
        other('vision-lab/static/test.jpg','Test PCB')
      ),
      collage('Computer vision inspection',
        other('vision-lab/static/detection.jpg','AI component detection'),
        other('vision-lab/static/inspection.jpg','Components requiring review')
      ),
      notes('Inspection results',
        'Comparing detected components between the reference and test boards.',
        [
          '24 reference detections',
          '18 test detections',
          '15 matched components',
          '9 potentially missing components',
          '3 unexpected detections'
        ],
        'Results require human verification.'
      )
    ],

    robot: [
      collage('Getting the motors to move',video('uga-motion-demo.mp4','Stepper motor and driver bench test from the research presentation.'),photo('uga-controls-original.png','Mega controller, DM556T drivers and NEMA 23 motors.')),
      collage('From CAD to the gantry',photo('uga-design-original.png','**Inventor CAD** — gantry design from the research presentation.'),photo('uga-gantry-assembly.jpg','Physical gantry assembly.')),
      collage('In the workshop',photo('uga-measure.jpg','Measuring the rail.'),photo('uga-stepper.jpg','Fitting the stepper motor.'),photo('uga-cnc.jpg','Machining in the workshop.')),
      collage('A summer at UGA',photo('uga-robot.jpg','With the mobile research robot.'),photo('uga-presentation.jpg','Presenting the mechanical design.')),
      collage('Out in the field',video('uga-field-demo.mp4','Field data collection using a ZED stereo depth camera, supporting computer vision research for agricultural robotics.')),
      notes('Research scope','I contributed to both computer vision research and the electromechanical integration of the three-axis Cartesian gantry.',['**Computer vision:** I collected field images and depth data with a ZED stereo camera and trained a YOLO object detection model for the agricultural robotics research.','**Gantry integration:** I used Inventor drawings, machined parts on a CNC mill, assembled wiring harnesses and checked continuity while troubleshooting the motor controls and mechanical fit.'],'May–August 2026')
    ],
    future: [
      collage('The first screen',photo('future-display.jpg','E-ink interface.'),photo('future-testing.jpg','Testing the device on the workbench.')),
      collage('Living with the little screen',photo('future-handheld.jpg','Handheld display.'),photo('future-detail.jpg','Prototype detail.'),photo('future-finish.jpg','Later iteration.')),
      notes('Under the hood','Local storage lets the timer and activity log work without a network connection.',['ESP32-S3 and PlatformIO firmware.','Touch controls, local tracking and timers.','Low-power operation and refresh behavior remain active development areas.'],'')
    ],
    film: [
      collage('Through the viewfinder',video('film-demo3.mp4','Live camera viewfinder and filter testing.')),
      collage('Playing with color',photo('film-camera.jpg','Classic chrome-inspired rendering.'),photo('film-winter.jpg','Winter DV study.'),photo('film-blackwhite.jpg','Monochrome study.')),
      collage('Camera in action',video('film-demo.mp4','Live camera interface demonstration.')),
      notes('How I built it','I used OpenCV to experiment with colors on a live camera feed before capturing an image.',['Python and OpenCV processing.','DJI webcam input and physical-control experiments.','Capture and display integration are prototype features.'],'')
    ],
    minitv: [
      collage('The tiny TV in action',{...video('mini-tv-full-demo.mp4','**LCD playback** — original recording with sound.'),audio:true}),
      collage('On the workbench',photo('mini-tv-wiring.jpg','Display and wiring.'),photo('mini-tv-build1.jpg','Prototype assembly.'),photo('mini-tv-display.jpg','LCD test.')),
      notes('What worked and what did not','The recording establishes LCD playback. It does not establish a sustained frame rate.',['Audio amplification and physical button experiments.','Audio-video synchronization and button integration remained in progress.'],'')
    ],
    eco: [
      collage('Testing the solar station',video('eco-demo2.mp4','Outdoor equipment and monitoring setup during the December test.'),photo('eco-field-0093.jpg','With the prototype test equipment.')),
      collage('How the power flows',photo('eco-system-diagram.png','System block diagram.'),photo('eco-schematic.png','**Revision G** — schematic from our report.')),
      collage('Drawing the board',photo('eco-pcb-layout.jpg','**PCB layout** — Revision G.'),photo('eco-sense.png','Current-sensing design.')),
      collage('From the schematic to the bench',photo('eco-prototype1.jpg','Monitoring-board prototype.'),photo('eco-lcd.jpg','LCD bench test.')),
      collage('Outside with the prototype',photo('eco-field-0076.jpg','Panel, meter and laptop.'),photo('eco-field-0083.jpg','MPPT controller and PV panel.')),
      collage('A closer look at the setup',video('eco-demo1.mp4','Controller and test equipment.'),video('eco-demo3.mp4','Outdoor prototype setup.')),
      notes('Where we left off in December','By the end of the semester, we had two separate bench demonstrations: the controller talking to a PC and the PIC18 LCD showing fixed text.',['The controller handles energy conversion; the custom board is for monitoring.','PCB release, calibrated sensing and reliable standalone telemetry are next steps.','Outdoor charging performance and delivered energy are not yet verified.'],'')
    ],
    microgrid: [
      collage('Exploring the island',video('solar-demo2.mp4','Interactive island: simulated generation, demand, storage and load priority.')),
      collage('From the control room',video('solar-demo1.mp4','Earlier control-room interface showing simulated power flow.')),
      notes('What the simulation can show','I can change generation, storage availability and dispatch mode and watch the island respond. It is a way to explore the behavior of a microgrid, not a real power system.',['Manual control remains available without hardware.','Optional serial input can map a PIC18 potentiometer to simulated solar output.','This is an educational model, not a deployed electrical system.'],'')
    ],
    contest: [
      collage('Competition day',photo('rc-gripper-01.jpg','With my teammate and our RC gripper robot.')),
      collage('The robot up close',photo('rc-gripper-02.jpg','Onboard electronics and wiring.'),photo('rc-gripper-03.jpg','Chassis and custom gripper.'),photo('rc-gripper-04.jpg','Assembled robot from the side.')),
      collage('Getting the robot moving',video('rc-clip-8759.mp4','Competition footage.'),video('rc-clip-8765.mp4','Additional recording from the robot build.')),
      collage('More from competition day',video('rc-clip-8789.mp4','Robot project footage.'),video('rc-clip-8794.mp4','Robot project footage.'))
    ],
    vex: [
      collage('At the workshop',photo('vex-team-1.jpg','Our team robot on the workbench.'),photo('vex-team-2.jpg','A look around the competition field.')),
      collage('A moment from VEX',{...video('vex-team-alternate.mp4','**VEX team session** — December 10, 2026.'),audio:true})
    ]
  };
  



/* EDITORIAL START */
const editorialData = {"vision": {"summary": "I wanted to see if computer vision could help engineers inspect circuit boards without manually checking every component. So I built an experimental optical inspection system.", "points": ["**The challenge:** Comparing two PCB photographs that do not perfectly align.", "**My approach:** OpenCV image alignment, YOLO component detection and component matching.", "**The prototype:** A static page with saved overlays and counts for human review."], "next": "I would like to turn this into a real-time inspection station with controlled lighting, a fixed camera and more reliable component verification."}, "microgrid": {"summary": "I have always been curious about how renewable energy could change the way we live. Solarpunk Lab became my way of exploring that idea through an interactive island simulation.", "points": ["**The question:** What happens when electricity demand exceeds generation?", "**What I built:** A browser-based simulation of generation, storage and load priorities.", "**Hardware exploration:** Optional PIC18 potentiometer input."], "next": "I want to explore more realistic battery models, changing weather conditions and hardware-in-the-loop experiments."}, "eco": {"summary": "Joshua and I wanted to build a solar charging station that could work on campus without relying on an internet connection. My focus was the electronics and embedded monitoring system.", "points": ["**My role:** Lead systems engineering and custom PCB development.", "**Hardware:** Solar panels, MPPT charge controller, battery and PIC18 microcontroller.", "**Progress:** Controller communication and separate LCD bench testing."], "next": "The next challenge is bringing the monitoring system together, calibrating the sensors and validating charging performance outdoors."}, "robot": {"summary": "During my summer at the University of Georgia, I worked on a mobile agricultural research robot. It was an opportunity to learn how mechanical design, electronics and motor control come together in a real research environment.", "points": ["**My contribution:** ZED field data collection, YOLO training, three-axis gantry assembly and motor control.", "**Hands-on work:** CNC machining, wiring, harness assembly and continuity testing.", "**Hardware:** Stepper motors, motor drivers and microcontroller-based control."], "next": "The experience made me interested in improving motion accuracy, reliability and coordination between mechanical and electrical subsystems."}, "future": {"summary": "I found myself checking my phone for simple things and getting distracted. I wanted to build a small device that would help me spend less time looking at my phone.", "points": ["**Hardware:** XIAO ESP32-S3 and an e-ink touchscreen.", "**Software:** Offline tracking, timers and daily routines.", "**Design goal:** Make technology useful without making it distracting."], "next": "I want to improve battery life, display refresh behavior and make the interface easier to use every day."}, "film": {"summary": "I love the feeling of old film photographs. Instead of buying another camera, I wanted to experiment with the camera I already owned and see how much of that experience I could recreate through software.", "points": ["**Hardware:** DJI Osmo Action 4 as a camera input.", "**Software:** Python, OpenCV and real-time color processing.", "**Design:** A custom digital viewfinder inspired by film photography."], "next": "I want to improve the color processing, physical camera controls and the overall capture experience."}, "minitv": {"summary": "I wanted something a little unusual for Christmas break, so I decided to build my own miniature television. A simple idea turned into an interesting experiment with embedded video playback.", "points": ["**Hardware:** Raspberry Pi and a 320 x 240 LCD.", "**Challenge:** Converting video and displaying frames efficiently.", "**Progress:** Video playback worked; audio synchronization and controls remained in development."], "next": "I would improve audio-video synchronization, integrate physical buttons and design a complete enclosure."}, "contest": {"summary": "Elijah and I built a radio-controlled robot for our university engineering competition. Getting the gripper and drivetrain to work together took plenty of trial and error.", "points": ["**Hardware:** Arduino, radio control and custom mechanical parts.", "**Engineering challenge:** Reliable movement and object manipulation.", "**Result:** We reached the final round of the competition."], "next": "I would focus on improving gripper alignment, mechanical reliability and testing under competition conditions."}, "vex": {"summary": "I joined our university robotics team because I wanted more experience building robots with other engineers. It gave me another opportunity to learn through hands-on teamwork.", "points": ["**Experience:** Drivetrain and manipulator assembly.", "**Technical exposure:** Robot programming and mechanical integration.", "**What mattered:** Learning how different subsystems work together."], "next": "I want to become more confident in robot control, autonomous behavior and mechanical design."}};

Object.entries(editorialData).forEach(([key, data]) => {
    if (!projects[key]) return;
    projects[key].summary = data.summary;
    projects[key].points = data.points;

    if (key !== 'vision' && books[key]) {
        books[key].push(
            notes('Where I want to take it', data.next, [], '')
        );
    }
});

if (projects.vision) {
    books.vision = [
        collage('The two circuit boards',
            other('vision-lab/static/reference.jpg','Reference board'),
            other('vision-lab/static/test.jpg','Test board')
        ),
        notes('Image alignment',
            'Before comparing components, I needed to align the photographs so that perspective differences would not interfere with the inspection.',
            [
                'Align the OpenCV images before comparing component positions. The alignment method is undocumented.',
                'YOLO detection of electronic components.',
                'Comparison between reference and test detections.'
            ], ''
        ),
        collage('From detection to inspection',
            other('vision-lab/static/detection.jpg','AI component detection'),
            other('vision-lab/static/inspection.jpg','Inspection results')
        ),
        notes('Reading the comparison',
            'A match pairs two detections. Each board has a different number of unmatched predictions.',
            [
                '15 reported matches. The saved output does not specify how pairs were selected.',
                '24 − 15 = 9 unmatched reference detections.',
                '18 − 15 = 3 unmatched test detections.'
            ],
            'These are experimental results, not verified detection accuracy.'
        ),
        notes('Where I want to take it',
            editorialData.vision.next, [], ''
        )
    ];
}
/* EDITORIAL END */


/* CASE STUDY START */

const caseStudyDetails = {
    microgrid: [
        'assets/solarpunk-landscape.jpg',
        '**Energy balance:** Test changing solar generation and unpredictable demand.',
        '**Storage:** Introduce battery capacity and charging constraints.',
        '**Hardware:** Validate the PIC18 input and compare simulated responses.'
    ],
    vision: [
        'vision-lab/static/inspection.jpg',
        '**Accuracy:** Collect more labeled PCB photographs.',
        '**Repeatability:** Control camera position and lighting.',
        '**Validation:** Compare inspection predictions with manually verified components.'
    ],
    eco: [
        'assets/journal/eco-field-0083.jpg',
        '**Integration:** Connect monitoring hardware to the actual charging system.',
        '**Calibration:** Compare voltage and current measurements with reference instruments.',
        '**Validation:** Record outdoor energy and charging performance.'
    ],
    robot: [
        'assets/journal/uga-gantry-assembly.jpg',
        '**Motion:** Measure positioning repeatability.',
        '**Integration:** Check mechanical alignment and motor coordination.',
        '**Reliability:** Test wiring and repeated gantry movement.'
    ],
    future: [
        'assets/journal/future-display.jpg',
        '**Power:** Measure standby and active current.',
        '**Interface:** Improve touchscreen response.',
        '**Firmware:** Test local storage and display refresh.'
    ],
    film: [
        'assets/journal/film-camera.jpg',
        '**Image quality:** Compare processing under different lighting.',
        '**Performance:** Measure live-frame processing speed.',
        '**Controls:** Improve capture and filter-selection workflow.'
    ],
    minitv: [
        'assets/journal/mini-tv-display.jpg',
        '**Playback:** Measure sustainable frame rate.',
        '**Audio:** Improve synchronization with video.',
        '**Hardware:** Integrate buttons and enclosure.'
    ],
    contest: [
        'assets/journal/rc-gripper-03.jpg',
        '**Mechanics:** Improve gripper alignment.',
        '**Control:** Test repeatable object manipulation.',
        '**Reliability:** Run repeated competition-style trials.'
    ],
    vex: [
        'assets/journal/vex-team-1.jpg',
        '**Control:** Learn autonomous navigation and feedback.',
        '**Mechanics:** Improve drivetrain and manipulator integration.',
        '**Testing:** Develop repeatable robot test procedures.'
    ]
};

Object.entries(caseStudyDetails).forEach(([key,data])=>{
    const pages = books[key];

    if(!pages) return;

    const last = pages.find(p =>
        p.title === 'Where I want to take it' ||
        p.title === 'What I would test next'
    );

    if(last){
        last.title = 'What I would test next';
        last.points = data.slice(1);
        last.picture = data[0];
    }
});

/* CASE STUDY END */


/* RECRUITER START */
const recruiterRecords = {"vision": ["Computer vision for electronic assembly inspection.", "Designed the detection, alignment and inspection workflow.", "OpenCV and YOLO for the recorded comparison. Static HTML for the results.", "24 reference and 18 test detections; 15 matches, 9 potentially missing and 3 unexpected detections. Human verification required.", "Use labeled board pairs and fixed lighting to count false matches and missed detections separately.", "vision-lab/static/inspection.jpg"], "microgrid": ["An interactive experiment in renewable energy management.", "Developed the microgrid simulation and hardware input interface.", "JavaScript, energy modeling, optional PIC18 input.", "Interactive generation, storage and load-priority simulation.", "Compare manual and serial inputs at the same simulated solar level. Check that both yield the same load allocation.", "assets/solarpunk-landscape.jpg"], "eco": ["Offline solar charging and embedded monitoring for campus use.", "Lead systems engineering and PCB development.", "PIC18F47Q84, INA240, KiCad, RS-485 Modbus, 30 A MPPT, 12 V / 20 Ah battery, 220 W rated PV.", "Controller communication and LCD bench demonstrations.", "Compare the monitoring board with reference instruments before logging outdoor energy delivery.", "assets/journal/eco-field-0083.jpg"], "robot": ["Agricultural robotics research at the University of Georgia.", "ZED field data collection, YOLO training, gantry assembly, motor control and electrical integration.", "NEMA 23 steppers, DM556T drivers, Arduino Mega 2560, CNC, wiring and mechanical fabrication.", "Hands-on development and bench testing of the gantry.", "Command the same travel from both directions and measure the final carriage position across repeated runs.", "assets/journal/uga-gantry-assembly.jpg"], "future": ["An offline e-ink device built to reduce phone distractions.", "Firmware development and touchscreen interface design.", "ESP32-S3, e-ink, PlatformIO.", "Functional tracking and timer prototype.", "Compare a timer that refreshes frequently with one that updates only when the displayed minute changes.", "assets/journal/future-display.jpg"], "film": ["A digital camera experiment inspired by analog photography.", "Real-time image processing and custom viewfinder development.", "Python, OpenCV, DJI camera.", "Live camera feed with selectable color treatments.", "Compare preview latency with filters enabled and disabled before mapping capture to a physical button.", "assets/journal/film-camera.jpg"], "minitv": ["A miniature television built around a Raspberry Pi.", "Embedded video playback and hardware integration.", "Raspberry Pi, RGB565, FFmpeg, LCD.", "Functional LCD video playback.", "Use a clip with synchronized visual and audio cues to check playback drift over time.", "assets/journal/mini-tv-display.jpg"], "contest": ["A radio-controlled robot designed for object manipulation.", "Robot assembly and gripper integration with my teammate.", "Arduino, radio control, 3D printing.", "Reached the final round of the engineering competition.", "Inspect the printed joints for play after repeated pickups to separate alignment drift from driver variation.", "assets/journal/rc-gripper-03.jpg"], "vex": ["Hands-on university team robotics development.", "Contributed to drivetrain and manipulator assembly.", "VEX robotics, C programming, mechanical integration.", "Practical experience working on a team robot.", "Record drive commands alongside wheel travel before attempting an autonomous route.", "assets/journal/vex-team-1.jpg"]};

Object.entries(recruiterRecords).forEach(([key,r])=>{
    if(!projects[key]) return;

    projects[key].summary=r[0];

    projects[key].points=[
        '**My contribution:** '+r[1],
        '**Technical skills:** '+r[2],
        '**Result:** '+r[3]
    ];

    const pages=books[key]||[];

    const last=pages.find(p =>
        p.title==='Where I want to take it' ||
        p.title==='What I would test next'
    );

    if(last){
        last.title='Next test';
        last.text=r[4];
        last.points=[];
        last.picture=r[5];
    }
});
/* RECRUITER END */

/* RECRUITER-OPTIMIZATION:case-data:START */
const engineeringCases = {
  "robot": {
    "status": "Research contribution completed",
    "summary": "The team studied how a mobile agricultural robot could detect objects in the field and position a tool along three axes.",
    "contribution": "I collected ZED field images and depth data, trained a YOLO object detector and helped integrate the three-axis Cartesian gantry.",
    "tools": "ZED stereo camera, YOLO, Inventor, CNC mill, NEMA 23 motors, DM556T drivers, Arduino Mega 2560.",
    "approach": "A stationary carriage could have an electrical or mechanical cause. Continuity and fit checks address different parts of that problem.",
    "implementation": "I measured the rail, machined parts, fitted stepper motors and wired the harnesses. The team’s larger task was to integrate the gantry with the mobile platform.",
    "testing": "The bench clip shows the controller, drivers and motors. A continuity check can find an open connection but cannot verify motion under load.",
    "challenge": "Motor rotation alone cannot establish carriage travel. The drive settings and mechanical transmission determine travel per pulse.",
    "result": "I trained a YOLO detector and documented the gantry assembly and motor movement. The team’s broader goal was automated plant surgery.",
    "evidence": "ZED field recording, Inventor CAD, control hardware, machining photos and bench motion video.",
    "next": "Measure axis repeatability and cable reliability through repeated motion tests."
  },
  "eco": {
    "status": "Ongoing prototype",
    "summary": "Monitor a solar charging station without relying on a network connection.",
    "contribution": "I lead system design with Joshua Novotny and designed the Revision G monitoring PCB in KiCad.",
    "tools": "PIC18F47Q84, INA240 current sensing, RS-485 Modbus, MPPT controller.",
    "approach": "The MPPT controller handles charging. A separate PIC18 board can monitor the system without taking over power conversion.",
    "implementation": "Revision G uses an INA240 for shunt sensing. RS-485 Modbus is the planned path from the controller to the PIC18.",
    "testing": "The PC test checked communication. Fixed text checked the LCD. Neither test showed a live controller reading on the PIC18 display.",
    "challenge": "The 14.5 A estimate exceeds the battery label’s initial-current limit of less than 6 A. No measured charging current or delivered energy is available.",
    "result": "We tested subsystems separately on the bench. Full charging tests and delivered-energy measurements are pending.",
    "evidence": "System diagram, Revision G schematic and layout, sensing design, LCD and hardware photos, outdoor test videos.",
    "next": "Complete board verification, calibrate current and voltage sensing, log measured charging performance."
  },
  "electricaltest": {
    "status": "Coursework completed",
    "summary": "How does lowering resistance change the ringing after a voltage step?",
    "contribution": "I modeled RL and RLC transients and simulated four resistance values. Elijah Nicholson and I tested the 100 Ω circuit.",
    "tools": "NI Multisim, function generator, breadboard, Keysight DSOX1102G oscilloscope.",
    "approach": "I held L and C fixed and changed R to isolate its effect on damping. The ideal model predicts critical damping at 1 kΩ.",
    "implementation": "I simulated 1 kΩ, 500 Ω, 200 Ω and 100 Ω. We built the 100 Ω circuit on a breadboard.",
    "testing": "The simulation showed stronger ringing at lower resistance. The 100 Ω trace also rang, but the input waveforms differed.",
    "challenge": "The RL scope capture is too coarse to resolve microsecond transients.",
    "result": "The model predicted critical damping at 1 kΩ and stronger ringing at lower resistance. I observed ringing at 100 Ω on the bench.",
    "evidence": "Original notebook, schematics, virtual scope traces, breadboard photo, bench scope photo and ideal-model table.",
    "next": "Repeat all four cases with matching input and probe settings."
  },
  "vision": {
    "status": "Completed demo · accuracy unverified",
    "summary": "Which components differ between two photographs of a circuit board?",
    "contribution": "I aligned the board photographs in OpenCV and compared YOLO detections. I published the image overlays for review.",
    "tools": "OpenCV and YOLO for the recorded comparison. Static HTML for the results.",
    "approach": "Align reference and test images before comparing detected component classes and locations.",
    "implementation": "The results page pairs two board photos with saved overlays. It runs no detection code. The matching rule and thresholds are undocumented.",
    "testing": "I counted unmatched detections on each board separately. A missed detection and a physically missing part can look identical in the comparison.",
    "challenge": "Perspective, lighting, and detection uncertainty can create false differences.",
    "result": "The recording shows component matching for human review. Detection accuracy remains unverified.",
    "evidence": "Reference and test board photographs, detection/inspection visualizations and interactive demo.",
    "next": "Collect labeled images, control imaging conditions and compare detections with manually verified components."
  },
  "gaming": {
    "status": "Completed coursework",
    "summary": "Connect display, memory, sound and player inputs to one PIC18 controller.",
    "contribution": "I configured microcontroller peripherals and debugged embedded C firmware in MPLAB X.",
    "tools": "PIC18, SPI LCD, EEPROM, audio amplifier and switches.",
    "approach": "A blank screen does not isolate the fault. A useful first check would be to compare chip select, clock and data against the display timing requirements.",
    "implementation": "I configured the PIC18 interfaces and debugged the firmware in MPLAB X.",
    "testing": "I debugged the peripheral code in MPLAB X. The board files alone cannot show a successful SPI transfer or EEPROM readback.",
    "challenge": "Display transfers and button handling share processor time.",
    "result": "A display test by itself cannot establish that the game loop responds to input.",
    "evidence": "Use the course board repository below to inspect the platform. The KiCad schematic includes a PIC18F47Q84, pushbuttons and test points. I have not linked game firmware.",
    "next": "Publish original firmware, wiring details and individual peripheral test results where permitted."
  },
  "contest": {
    "status": "Competition completed",
    "summary": "Drive a robot by radio and pick up objects during a campus competition.",
    "contribution": "Elijah and I assembled the robot. I helped integrate the printed gripper with the chassis.",
    "tools": "Arduino, radio control, 3D-printed gripper.",
    "approach": "Combine drivetrain control with a manipulator and iteratively adjust its alignment.",
    "implementation": "Assemble chassis, onboard electronics, radio control and printed gripper components.",
    "testing": "Competition trials and motion footage document robot operation.",
    "challenge": "A missed pickup could come from the approach angle or jaw alignment. A controlled test would vary one at a time.",
    "result": "One successful pickup cannot establish how reliably the robot grasps an object.",
    "evidence": "Compare the chassis and electronics photos with the competition clips to see the position of the gripper relative to the wheels.",
    "next": "Repeat pickups at fixed approach angles and log successes, slips and misses."
  },
  "vex": {
    "status": "Completed team sessions",
    "summary": "Fit the drivetrain and manipulator into our university team’s VEX robot.",
    "contribution": "I helped assemble both mechanisms during team workshop sessions. My role focused on mechanical integration.",
    "tools": "VEX hardware, drivetrain assembly, manipulator fit.",
    "approach": "Assemble and integrate mechanical components with the team's existing system.",
    "implementation": "I helped assemble the drivetrain and manipulator. The team handled the overall robot integration.",
    "testing": "Workshop footage documents assembly. The field photo provides competition context.",
    "challenge": "The next mechanical check is clearance through the manipulator’s travel. The photos cannot establish clearance during motion.",
    "result": "The assembly record supports my mechanical role. Control performance would need separate testing.",
    "evidence": "The workshop view shows where the manipulator sits relative to the chassis. The December video records the team session.",
    "next": "Compare straight-line drift across runs and check manipulator clearance at each position."
  },
  "cellwatch": {
    "status": "Early development · unvalidated",
    "summary": "Scale and filter a voltage signal for a future battery monitor.",
    "contribution": "I started the AFE-001 sensing circuit design and identified input range and filtering as the first design questions.",
    "tools": "KiCad and a PIC18F47Q84 course board.",
    "approach": "For an unloaded divider, Vout = Vin × R₂ / (R₁ + R₂). Check the maximum output against the ADC range.",
    "implementation": "For a first-order RC filter, the cutoff is 1 / (2πRC). The effective resistance depends on the source and divider.",
    "testing": "Proposed simulation: sweep input voltage and resistor tolerances. No measured values are available.",
    "challenge": "ADC loading can shift the divider output. No component values have been validated.",
    "result": "AFE-001 is a proposed sensing path. The divider and filter equations are design checks, with no selected values or measured response.",
    "evidence": "The schematic review needs the maximum input, ADC reference voltage, resistor tolerances and acceptable settling time.",
    "next": "Complete schematic review and simulation, then PCB review and safe low-voltage bench characterization."
  },
  "factory": {
    "status": "Planning · unvalidated",
    "summary": "Plan a tabletop station that detects, inspects and sorts parts.",
    "contribution": "I scoped the process and identified control sequencing and fault handling as the first design tasks.",
    "tools": "PLC inputs and outputs, ladder logic and an operator interface.",
    "approach": "Separate inspection from motion so that a missing decision can be handled explicitly.",
    "implementation": "Proposed states: idle, part detected, awaiting decision, routing and fault.",
    "testing": "Proposed check: withhold the inspection signal and verify that the sequence enters a fault state.",
    "challenge": "Sensor choice and timing limits depend on part spacing and travel speed.",
    "result": "The first deliverable is an I/O list. For each signal, specify its normal state and what happens if it fails to change.",
    "evidence": "A timing diagram should connect each sensor event to a command and a timeout.",
    "next": "Create the I/O list and sequence, simulate logic, then document a small physical prototype and repeatable tests."
  },
  "microgrid": {
    "status": "Interactive simulation",
    "summary": "When electricity is scarce, which loads should an island microgrid serve first?",
    "contribution": "I built the dispatch model, interactive controls and an optional serial input for a PIC18 potentiometer.",
    "tools": "JavaScript, Web Serial, battery energy calculations.",
    "approach": "Allocate simulated power to loads by priority and update battery energy over time.",
    "implementation": "Interactive island, manual controls and optional mapped serial input.",
    "testing": "The model fixes demand at 100 kW. Change supply or disable the battery and compare served load with unmet demand.",
    "challenge": "Discharge is limited to 30 kW and the energy remaining in each five-minute step. The serial input has not been verified here with a physical PIC18.",
    "result": "Simulation check: priority mode, 20 kW solar, no grid input and 48 kWh stored. The battery supplied 30 kW, serving 50 kW of the 100 kW demand.",
    "evidence": "After five minutes, storage fell to 45.5 kWh. With storage disabled, 20 kW fell short of the first 30 kW hospital block. The priority rule then served zero load.",
    "next": "Compare this strict priority rule with one that allows smaller loads to use the remaining power."
  },
  "future": {
    "status": "Ongoing prototype",
    "summary": "Check timers and daily routines without reaching for a phone.",
    "contribution": "I wrote the firmware and designed an offline touchscreen interface that stores activity locally.",
    "tools": "XIAO ESP32-S3, C++, PlatformIO, e-ink touchscreen.",
    "approach": "Keep routine tracking local and make the interface focused and low-power.",
    "implementation": "Integrate display, touch input, timers and tracking firmware.",
    "testing": "Prototype interface and timer/tracking demonstrations.",
    "challenge": "Display refresh, sleep behavior and power consumption.",
    "result": "An e-ink panel holds its image between updates. A static screen alone cannot establish low standby current.",
    "evidence": "Compare the interface photo with the handheld build to see how much information fits on the display.",
    "next": "Log current in sleep, during touch input and during a full screen refresh."
  },
  "film": {
    "status": "Ongoing prototype",
    "summary": "Preview a film-inspired color treatment before taking a picture.",
    "contribution": "I built a viewfinder that processes webcam frames and lets me change filters while watching the live feed.",
    "tools": "Python, OpenCV, DJI Osmo Action 4.",
    "approach": "Process live frames with selectable color treatments before capture.",
    "implementation": "Integrate live camera input, filters and control experiments.",
    "testing": "Recorded live camera feed and visual comparison of filters.",
    "challenge": "To separate camera delay from filter cost, I would time the same frames with processing enabled and disabled.",
    "result": "The samples show visual differences. They lack a common calibrated target for comparing color accuracy.",
    "evidence": "The viewfinder recording shows a live feed. The stills make it easier to inspect monochrome and color treatments.",
    "next": "Time each filter on the same input clip and compare dropped frames."
  },
  "minitv": {
    "status": "Ongoing prototype",
    "summary": "Play video on a 320 × 240 LCD with a Raspberry Pi.",
    "contribution": "I wired the display, converted video for RGB565 playback and experimented with buttons and a speaker.",
    "tools": "Raspberry Pi, FFmpeg, 16-bit RGB565, LCD.",
    "approach": "Convert video into a display-friendly pixel format and manage data throughput.",
    "implementation": "Integrate LCD wiring and software video playback; experiment with audio and buttons.",
    "testing": "Recorded working LCD video playback.",
    "challenge": "At 15 fps, a frame has 66.7 ms for decoding and transfer. This is a target. The clip does not establish the sustained rate.",
    "result": "A visible picture confirms display output. It does not show whether frame delivery stays on schedule.",
    "evidence": "The bandwidth calculation covers raw pixel data. Decoding, bus overhead and audio also consume time.",
    "next": "Compare actual transfer time with the 66.7 ms frame budget at 15 fps."
  }
};
const featuredEvidence = {
  robot: collage('Gantry assembly', photo('uga-gantry-assembly.jpg','The bench video shows stepper motion. Positioning repeatability remains unmeasured. Plant surgery was the team’s research goal.')),
  eco: collage('Revision G monitoring board', photo('eco-pcb-layout.jpg','KiCad layout for sensing and telemetry. We demonstrated controller communication and PIC18 LCD output separately. Integrated charging remains unverified.')),
  vision: collage('PCB inspection overlay', other('vision-lab/static/inspection.jpg','Of 24 reference and 18 test detections, 15 matched. Nine possible omissions and three unexpected detections need human review.')),
  electricaltest: collage('100 Ω bench measurement', photo('electrical-testing/lab10-keysight.jpg','The Keysight trace shows damped ringing at 100 Ω. Different input settings limit the comparison with Multisim to waveform shape.'))
};
// The course board is a reference. The two concept books have no hardware photos.
const projectPreviews = {
  gaming: collage('Course hardware',photo('pic18-reference.png','PIC18F47Q84 chip reference. I completed peripheral configuration and debugging. Full game operation is unverified.')),
  contest: collage('Gripper and chassis',photo('rc-gripper-03.jpg','We reached the final round. The clips show the robot in operation. Grasp reliability is unmeasured.')),
  vex: collage('December team build',photo('vex-team-1.jpg','Drivetrain and manipulator assembly in the team workshop. The recording documents our build session, not an autonomous run.')),
  future: collage('Offline interface',photo('future-display.jpg','The photo shows the timer and routine interface. Standby current and battery life remain unmeasured.')),
  film: collage('Live color preview',photo('film-demo3-poster.jpg','The viewfinder recording shows the camera feed with a selected treatment. No independent timing or color calibration is available.')),
  minitv: collage('LCD playback',photo('mini-tv-playback.jpg','The bench recording shows video playing on the LCD. Synchronized audio and button controls are still in development.')),
  microgrid: collage('Simulated load dispatch',photo('solar-demo2-poster.jpg','With 20 kW solar and no grid input, priority mode served 50 kW using storage. Disabling storage left the first 30 kW block unmet, so the model served zero load.')),
  cellwatch: notes('AFE-001 design questions','Initial design only. No fabrication records or bench measurements are available.',[
    '**Input range:** What divider ratio keeps the ADC input in range across resistor tolerances?',
    '**Filtering:** How much settling time can the measurement tolerate?',
    '**First check:** Simulate the input range before comparing readings with a controlled low-voltage source.'
  ],''),
  factory: notes('Proposed sorting sequence','Planning only. No PLC implementation or physical test results.',[
    '**Detect:** Identify an incoming part and wait for an inspection result.',
    '**Route:** Map the decision to an actuator command and check that the part clears.',
    '**Fault cases:** Simulate a missing result, a stuck sensor and a timeout before physical trials.'
  ],'')
};
function engineeringIntro(key, project) {
  const record = engineeringCases[key];
  if (!record) return null;
  const title = project.title;
  return {type:'text',intro:true,title,kicker:project.kind+' · '+record.status,
    text:record.summary,points:['**My contribution:** '+record.contribution,(key==='factory'||key==='cellwatch'?'**Planning scope:** ':'**Tools:** ')+record.tools],
    link:key==='microgrid'?'solarpunk.html':key==='vision'?'vision-lab/index.html':null};
}
function engineeringPages(key) {
  const r=engineeringCases[key];
  if(!r)return [];
  const planning=key==='factory'||key==='cellwatch';
  const approach=notes(planning?'Design analysis':'Engineering approach','',[
    '**Design decision:** '+r.approach,(planning?'**Proposed model:** ':'**Implementation:** ')+r.implementation,
    (planning?'**Test plan:** ':'**Testing:** ')+r.testing,'**Challenges:** '+r.challenge
  ],'');
  if(featuredEvidence[key]){
    if(key==='electricaltest')approach.points.push('**Next steps:** '+r.next);
    return [featuredEvidence[key],approach];
  }
  const evidence=notes(planning?'Development milestones':'Evidence and limitations','',[
    '**Current scope:** '+r.result,'**Documentation:** '+r.evidence,'**Next step:** '+r.next
  ],'');
  if(key==='gaming')evidence.sourceLink=['Course board · KiCad files','https://github.com/byahpan/TNU_PIC18F_Microcontroller_Board'];
  return [projectPreviews[key],approach,evidence];
}
/* RECRUITER-OPTIMIZATION:case-data:END */


const shelf=document.getElementById('book-shelf');
  const dialog=document.getElementById('project-dialog'),stage=document.getElementById('reader-stage'),spread=document.getElementById('reader-spread'),pageLabel=document.getElementById('reader-page'),prev=document.getElementById('reader-prev'),next=document.getElementById('reader-next'),title=document.getElementById('reader-title');

  // Short UI ticks and a separate page-flip effect, unlocked by user interaction.
  let audioCtx,pendingEffect=null,pendingEffectAt=0;
  function unlockAudio(){
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return;
      audioCtx ||= new Audio();
      const flush=()=>{
        if(audioCtx.state!=='running'||!pendingEffect)return;
        const effect=pendingEffect,age=performance.now()-pendingEffectAt;
        pendingEffect=null;
        if(age<800)effect();
      };
      if(audioCtx.state==='running'){flush();return;}
      if(audioCtx.state!=='closed')audioCtx.resume().then(flush).catch(()=>{});
    }catch(e){}
  }
  function playEffect(effect){
    if(audioCtx?.state==='running'){effect();return;}
    pendingEffect=effect;pendingEffectAt=performance.now();unlockAudio();
  }
  // Safari may unlock audio on the release rather than the start of a touch.
  ['pointerdown','pointerup','touchend','keydown','click'].forEach(type=>
    document.addEventListener(type,unlockAudio,{capture:true,passive:true}));
  function noiseBurst(t,duration,volume,band,shape){
    const buffer=audioCtx.createBuffer(1,Math.round(audioCtx.sampleRate*duration),audioCtx.sampleRate);
    const data=buffer.getChannelData(0);
    let last=0;
    for(let i=0;i<data.length;i++){
      const white=Math.random()*2-1;
      last=.35*last+.65*white;
      data[i]=last*(shape?shape(i/data.length):1);
    }
    const source=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter(),gain=audioCtx.createGain();
    source.buffer=buffer;filter.type='bandpass';filter.frequency.value=band;filter.Q.value=.65;
    gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(volume,t+.004);
    gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
    source.connect(filter).connect(gain).connect(audioCtx.destination);
    source.start(t);source.stop(t+duration);
  }
  function paperSound(kind){
    if(kind!=='page')return;
    if(audioCtx?.state!=='running'){playEffect(()=>paperSound(kind));return;}
    const t=audioCtx.currentTime;
    // A soft lift, fluttering paper sweep, then the sheet settling.
    noiseBurst(t,.16,.065,1250,x=>.65+.35*Math.sin(x*19)**2);
    noiseBurst(t+.075,.36,.11,2300,x=>Math.sin(Math.PI*x)*(.55+.45*Math.sin(x*33)**2));
    noiseBurst(t+.29,.18,.045,700);
    noiseBurst(t+.38,.055,.035,1600);
  }
  // A single mechanical click for activation, a softer detent for horizontal browsing.
  function clickSound(){
    if(!audioCtx||audioCtx.state!=='running')return;
    const t=audioCtx.currentTime;
    noiseBurst(t,.026,.13,3200);
    noiseBurst(t,.017,.05,1050);
  }
  function shelfTick(){
    if(!audioCtx||audioCtx.state!=='running')return;
    const t=audioCtx.currentTime;
    noiseBurst(t,.032,.09,1450);
    noiseBurst(t,.018,.04,3200);
  }
  const interactive='a[href], button:not(:disabled), summary, [role="button"], [role="link"]';
  const hit=e=>e.target instanceof Element?e.target.closest(interactive):null;
  const eligible=node=>node&&!node.closest('[aria-disabled="true"],[disabled],video,audio,#reader-prev,#reader-next');
  const videoPlaying=()=>[...dialog.querySelectorAll('video')].some(v=>!v.paused&&!v.ended);
  document.addEventListener('click',e=>{
    if(!e.isTrusted||e.defaultPrevented||!eligible(hit(e))||videoPlaying())return;
    playEffect(clickSound);
  });
  const narrow=matchMedia('(max-width: 740px), (max-height: 470px)');
  const step=()=>narrow.matches?1:2;
  let active=null,leaves=[],page=0,resumePortfolioMusic=false;
  const el=(tag,className,text)=>{const n=document.createElement(tag); if(className)n.className=className;if(text)n.textContent=text;return n};

  const technical = {
  "eco": {
    "title": "Solar and battery sizing",
    "entries": [
      {
        "label": "Panel sizing",
        "formula": "P = 2 × 110 W = 220 W",
        "text": "Nameplate power of the two panels in parallel; not measured output."
      },
      {
        "label": "Battery energy",
        "formula": "E = 12 V × 20 Ah = 240 Wh",
        "text": "Nominal energy, not usable capacity."
      },
      {
        "label": "Charging current (report estimate)",
        "formula": "I = (0.95 × 220 W) / 14.4 V ≈ 14.5 A",
        "text": "This exceeds the battery label's initial-current boundary (< 6 A). The calculation is a screening result, not a validated operating point."
      }
    ],
    "refs": [
      [
        "PIC18F47Q84 datasheet",
        "https://www.microchip.com/en-us/product/PIC18F47Q84"
      ],
      [
        "INA240 datasheet",
        "https://www.ti.com/lit/ds/symlink/ina240.pdf"
      ],
      [
        "TRIRON series datasheet",
        "https://www.epever.com/wp-content/uploads/2021/05/EPEVER-Datasheet-TRIRON.pdf"
      ]
    ]
  },
  "robot": {
    "title": "Notes from the gantry",
    "entries": [
      {
        "label": "Motion",
        "text": "The goal was to move the tool along X, Y and Z. The NEMA 23 motors were driven by DM556T drivers."
      },
      {
        "label": "Stepper motion",
        "formula": "travel = pulses × travel per pulse",
        "text": "A useful relation for calibration; the actual travel per pulse depends on the drive and mechanics. No measured value claimed here."
      },
      {
        "label": "On the bench",
        "text": "I helped with mechanical fit, milling, harnesses and checking electrical continuity."
      }
    ]
  },
  "future": {
    "title": "Display refresh and sleep",
    "entries": [
      {
        "label": "E-ink",
        "text": "A static list can stay visible between updates. A timer needs regular refreshes, so the update interval affects both readability and power use."
      },
      {
        "label": "Offline",
        "text": "Keep routine data locally instead of relying on a server."
      },
      {
        "label": "Power",
        "text": "Deep sleep and display refresh behavior were still being tested."
      }
    ],
    "refs": [
      [
        "Sticky hardware guide",
        "https://www.seeedstudio.com/sticky/docs/device-guide/hardware-overview/"
      ]
    ]
  },
  "film": {
    "title": "Frame processing",
    "entries": [
      {
        "label": "Capture",
        "text": "Read each frame from the DJI camera or laptop webcam."
      },
      {
        "label": "Color",
        "text": "Apply the selected film-inspired color adjustments live, then display the processed frame."
      },
      {
        "label": "Capture controls",
        "text": "Experimented with changing filters during recording and saving the result."
      }
    ],
    "refs": [
      [
        "OpenCV video capture guide",
        "https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html"
      ]
    ]
  },
  "minitv": {
    "title": "LCD bandwidth budget",
    "entries": [
      {
        "label": "One RGB565 frame",
        "formula": "320 × 240 × 2 = 153,600 bytes",
        "text": "16-bit color means two bytes per pixel."
      },
      {
        "label": "15 frames per second",
        "formula": "153,600 × 15 = 2.304 MB/s",
        "text": "Raw pixel data only; this excludes transfer overhead."
      },
      {
        "label": "Frame timing",
        "formula": "1 / 15 s ≈ 66.7 ms",
        "text": "Audio and video timing needed more work. These are calculated targets, not measured throughput."
      }
    ],
    "refs": [
      [
        "Waveshare 2-inch LCD manual and specs",
        "https://www.waveshare.com/2inch-LCD-Module.htm"
      ]
    ]
  },
  "microgrid": {
    "title": "One step in the simulation",
    "entries": [
      {
        "label": "Power available",
        "formula": "P available = P solar + P grid + P battery",
        "text": "I allocate that power to loads according to their simulated priority."
      },
      {
        "label": "Energy over time",
        "formula": "ΔE = P × Δt",
        "text": "The battery changes with the simulation time step, not by physically charging anything."
      },
      {
        "label": "Example",
        "formula": "30 kW × (5 / 60 h) = 2.5 kWh",
        "text": "Idealized energy for one five-minute step. This is an illustrative calculation."
      }
    ],
    "refs": [
      [
        "Web Serial API",
        "https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API"
      ]
    ]
  }
};
  function rich(tag,className,value=''){
    const node=el(tag,className);String(value).split(/(\*\*[^*]+\*\*)/).forEach(text=>{if(text.startsWith('**')&&text.endsWith('**'))node.append(el('strong','',text.slice(2,-2)));else node.append(document.createTextNode(text));});return node;
  }
  function blueprintLeaf(data){
    const leaf=el('section','reader-leaf tech-notebook');
    leaf.append(el('h3','',data.title));
    const content=el('div','tech-content');
    for(const entry of data.entries){
      const block=el('div','calculation-note');block.append(el('h4','',entry.label));
      
if(entry.formula){
    const equation = el('div','notebook-formula');

    const formulas = {
        'Power available': '<msub><mi>P</mi><mtext>avail</mtext></msub><mo>=</mo><msub><mi>P</mi><mtext>solar</mtext></msub><mo>+</mo><msub><mi>P</mi><mtext>grid</mtext></msub><mo>+</mo><msub><mi>P</mi><mtext>batt</mtext></msub>',
        'Energy over time': '<mi>&#916;E</mi><mo>=</mo><mi>P</mi><mi>&#916;t</mi>',
        'Example': '<mn>30</mn><mtext> kW</mtext><mo>&#215;</mo><mfrac><mn>5</mn><mn>60</mn></mfrac><mtext> h</mtext><mo>=</mo><mn>2.5</mn><mtext> kWh</mtext>',
        'Panel sizing': '<mi>P</mi><mo>=</mo><mn>2</mn><mo>&#215;</mo><mn>110</mn><mtext> W</mtext><mo>=</mo><mn>220</mn><mtext> W</mtext>',
        'Battery energy': '<mi>E</mi><mo>=</mo><mn>12</mn><mtext> V</mtext><mo>&#215;</mo><mn>20</mn><mtext> Ah</mtext><mo>=</mo><mn>240</mn><mtext> Wh</mtext>',
        'Charging current (report estimate)': '<mi>I</mi><mo>=</mo><mfrac><mrow><mn>0.95</mn><mo>&#215;</mo><mn>220</mn><mtext> W</mtext></mrow><mrow><mn>14.4</mn><mtext> V</mtext></mrow></mfrac><mo>&#8776;</mo><mn>14.5</mn><mtext> A</mtext>',
        'One RGB565 frame': '<mn>320</mn><mo>&#215;</mo><mn>240</mn><mo>&#215;</mo><mn>2</mn><mo>=</mo><mn>153600</mn><mtext> B</mtext>',
        '15 frames per second': '<mn>153600</mn><mo>&#215;</mo><mn>15</mn><mo>=</mo><mn>2.304</mn><mtext> MB/s</mtext>',
        'Frame timing': '<mi>T</mi><mo>=</mo><mfrac><mn>1</mn><mn>15</mn></mfrac><mtext> s</mtext><mo>&#8776;</mo><mn>66.7</mn><mtext> ms</mtext>',
        'Stepper motion': '<mi>d</mi><mo>=</mo><mi>N</mi><mo>&#215;</mo><msub><mi>d</mi><mtext>pulse</mtext></msub>'
    };

    if(formulas[entry.label]){
        equation.innerHTML =
            '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'
            + formulas[entry.label] + '</math>';
    } else {
        equation.textContent = entry.formula;
    }

    block.append(equation);
}

      if(entry.text)block.append(rich('p','',entry.text));
      content.append(block);
    }
    if(data.refs?.length){const refs=el('div','notebook-refs');refs.append(el('h4','','References'));for(const [label,url] of data.refs){const a=el('a','tech-ref',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a);}content.append(refs);}
    leaf.append(content);return leaf;
  }

  function textLeaf(data){
    const leaf=el('section','reader-leaf reader-text'+(data.intro?' reader-intro':''));
    if(data.kicker)leaf.append(el('p','leaf-kicker',data.kicker));
    leaf.append(el('h3','',data.title));
    const body=el('div','reader-text-body');
    if(data.text)body.append(rich('p','',data.text));
    if(data.points?.length){const ul=el('ul');data.points.forEach(point=>ul.append(rich('li','',point)));body.append(ul)}
    leaf.append(body);
    if(data.picture){
      const enlarge=el('a','reader-cover-link');
      enlarge.href=data.picture;
      enlarge.target='_blank';
      enlarge.rel='noopener';
      enlarge.setAttribute('aria-label','Enlarge '+title.textContent+' image');
      if(data.picture==='assets/solarpunk-landscape.jpg'){
        // The original artwork is stored sideways; match the cover and simulator rotation.
        const frame=el('div','reader-landscape-picture');
        const img=el('img');img.src=data.picture;img.alt='Illustrated green valley and blue sky';
        frame.append(img);enlarge.append(frame);
      }else{
        const img=el('img','reader-cover-picture');img.src=data.picture;img.alt=title.textContent;enlarge.append(img);
      }
      leaf.append(enlarge);
    }
    if(data.link){const a=el('a','reader-live-link',data.link.includes('vision-lab')?'View recorded results ↗':'Open interactive demo ↗');a.href=data.link;leaf.append(a)}
    if(data.labSources){
      const a=el('a','reader-live-link','Download source images · ZIP ↓');
      a.href='assets/electrical-testing-sources.zip';
      a.download='electrical-testing-sources.zip';
      leaf.append(a);
    }
    if(data.sourceLink){const a=el('a','reader-evidence-link',data.sourceLink[0]+' ↗');a.href=data.sourceLink[1];a.target='_blank';a.rel='noopener noreferrer';leaf.append(a);}
    if(data.note)leaf.append(el('p','leaf-note',data.note));
    return leaf;
  }
  function collageLeaf(data){
    const leaf=el('section','reader-leaf reader-collage');leaf.append(el('h3','',data.title));
    const grid=el('div','collage-grid');grid.dataset.count=data.media.length;
    data.media.forEach(item=>{
      const slot=el('div','media-slot');const fig=el('figure',item.video?'book-video':'');const fit=(w,h)=>{if(w&&h){fig.style.setProperty('--media-ratio',String(w/h));slot.dataset.orientation=w>=h?'landscape':'portrait';if(data.media.length===2&&[...grid.children].every(n=>n.dataset.orientation==='landscape'))grid.classList.add('stacked-pair')}};
      if(item.video){
        const frame=el('div','book-video-frame'),v=el('video');
        if(item.size)fit(...item.size);
        v.poster=item.poster;v.controls=true;v.preload='none';v.playsInline=true;
        v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');
        v.muted=!item.audio;v.defaultMuted=!item.audio;v.tabIndex=-1;
        v.addEventListener('loadedmetadata',()=>fit(v.videoWidth,v.videoHeight));
        const preview=el('button','video-preview');preview.type='button';
        preview.setAttribute('aria-label','Play video: '+item.note.replace(/\*\*/g,''));
        const img=el('img');img.src=item.poster;img.alt='';img.draggable=false;
        const play=el('span','video-preview-play');play.setAttribute('aria-hidden','true');
        preview.append(img,play);
        preview.addEventListener('click',()=>{
          preview.setAttribute('aria-busy','true');
          v.play().catch(()=>{preview.hidden=true;preview.removeAttribute('aria-busy');v.removeAttribute('tabindex');});
        });
        v.addEventListener('playing',()=>{preview.hidden=true;preview.removeAttribute('aria-busy');v.removeAttribute('tabindex');});
        v.src=item.src;frame.append(v,preview);fig.append(frame);
      }
      else{const a=el('a');a.href=item.src;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','View photo: '+item.note);const img=el('img');img.src=item.src;img.alt=item.note;img.decoding='async';img.draggable=false;img.onload=()=>fit(img.naturalWidth,img.naturalHeight);a.append(img);fig.append(a)}
      const caption=rich('figcaption','',item.note);if(item.source){const a=el('a','tech-ref','Source ↗');a.href=item.source;a.target='_blank';a.rel='noopener';caption.append(a)}if(item.license){const a=el('a','tech-ref','CC BY 4.0');a.href=item.license;a.target='_blank';a.rel='noopener';caption.append(a)}fig.append(caption);slot.append(fig);grid.append(slot);
    });
    leaf.append(grid);return leaf;
  }
  /* ELECTRICAL-TESTING:table-function:START */
  function electricalTableLeaf(data){
    const leaf=el('section','reader-leaf reader-text electrical-table-page');
    leaf.append(el('h3','',data.title));
    const body=el('div','reader-text-body electrical-table-body'),table=el('table','electrical-result-table');
    const thead=el('thead'),header=el('tr');
    data.columns.forEach(label=>{const th=el('th','',label);th.scope='col';header.append(th);});
    thead.append(header);table.append(thead);
    const tbody=el('tbody');
    data.rows.forEach(row=>{const tr=el('tr');row.forEach((value,i)=>{const cell=el(i===0?'th':'td','',value);if(i===0)cell.scope='row';tr.append(cell);});tbody.append(tr);});
    table.append(tbody);body.append(table,el('p','electrical-table-note',data.explanation));leaf.append(body);
    return leaf;
  }
/* ELECTRICAL-TESTING:table-function:END */
function buildLeaf(d){
/* ELECTRICAL-TESTING:table-dispatch:START */
if(d?.type==='electrical-table')return electricalTableLeaf(d);
/* ELECTRICAL-TESTING:table-dispatch:END */
return !d?el('section','reader-leaf reader-last'):d.type==='collage'?collageLeaf(d):d.type==='blueprint'?blueprintLeaf(d):textLeaf(d)}
  const finishVideoMusic=()=>{if(resumePortfolioMusic&&![...dialog.querySelectorAll('video')].some(v=>!v.paused&&!v.ended)){resumePortfolioMusic=false;document.getElementById('portfolio-music')?.play().catch(()=>{});}};
  function pauseProjectVideos(){dialog.querySelectorAll('video').forEach(v=>v.pause());finishVideoMusic();}
  dialog.addEventListener('play',e=>{if(e.target.tagName!=='VIDEO')return;const background=document.getElementById('portfolio-music');if(background&&!background.paused){resumePortfolioMusic=true;background.pause();}dialog.querySelectorAll('video').forEach(v=>{if(v!==e.target&&!v.paused)v.pause();});},true);
  for(const event of ['pause','ended','error'])dialog.addEventListener(event,e=>{if(e.target.tagName==='VIDEO')queueMicrotask(finishVideoMusic)},true);
  const jump=document.getElementById('lab-jump');
  const labOptions=Array.from(jump.options);
  function configureEvidenceMenu(key){
    const lab=key==='electricaltest';
    jump.hidden=!featuredEvidence[key]&&key!=='gaming';
    dialog.classList.toggle('has-evidence-menu',!jump.hidden);
    if(jump.hidden)return;
    if(lab){
      jump.replaceChildren(...labOptions);
    }else{
      jump.replaceChildren(new Option('Evidence…',''));
      leaves.forEach((leaf,index)=>{
        jump.add(new Option((index+1)+' · '+leaf.title,'page-'+index));
      });
    }
    jump.value='';
  }
  jump.addEventListener('change',()=>{
    const key=jump.value;
    jump.value='';
    const index=key.startsWith('page-')?Number(key.slice(5)):leaves.findIndex(d=>d.type===key||d.title===key||key==='sources'&&d.labSources);
    if(index<0)return;
    resetCurl();
    turning=false;
    page=Math.floor(index/step())*step();
    render();
  });
  function render(direction=0){
    pauseProjectVideos();
    spread.replaceChildren();spread.className='reader-spread';
    const size=step(),end=Math.min(page+size,leaves.length);
    for(let i=page;i<end;i++){const d=leaves[i];spread.append(buildLeaf(d))}
    if(size===2&&end-page===1){spread.append(buildLeaf(null))}
    prev.disabled=page===0;next.disabled=end>=leaves.length;
    pageLabel.title='Swipe across the book or tap either side to turn a page';pageLabel.textContent=size===1?'Page '+(page+1)+' of '+leaves.length:'Pages '+(page+1)+(end>page+1?'–'+end:'')+' of '+leaves.length;
    
  }
  function openBook(button){
    active=button;const key=button.dataset.project,p=projects[key];if(!p)return;dialog.dataset.project=key;
    title.textContent=key==='robot'?'University of Georgia · Plant Surgery Robot':key==='eco'?'Campus Eco Charge':key==='vision'?'vision.lab · PCB Component Detection':p.title;
    const first=engineeringIntro(key,p);
    const pages=books[key]||[];
    const overview=engineeringPages(key);leaves=[first,...overview,...pages];if(technical[key])leaves.splice(Math.min(2+overview.length,leaves.length),0,{type:'blueprint',...technical[key]});
    configureEvidenceMenu(key);
    if(key==='electricaltest'){
      leaves[leaves.length-1]={...leaves.at(-1),labSources:true};
    }
    page=0;render();if(!dialog.open)dialog.showModal();
  }
  shelf.addEventListener('click',e=>{const button=e.target.closest('.book-cover');if(!button||!shelf.contains(button))return;const original=originalBooks.find(book=>book.dataset.project===button.dataset.project);if(original)openBook(original);});
  let sheet=null,sheetDirection=0,sheetAngle=0,turnAnimation=null;
  function snapshot(leaf){
    const clone=leaf.cloneNode(true);
    clone.querySelectorAll('video').forEach((video,i)=>{
      const src=leaf.querySelectorAll('video')[i];let poster=src.poster;
      try{if(src.readyState>=2){const c=document.createElement('canvas');c.width=src.videoWidth;c.height=src.videoHeight;c.getContext('2d').drawImage(src,0,0);poster=c.toDataURL('image/jpeg',.75)}}catch{}
      if(poster){const img=el('img');img.src=poster;img.alt='';video.replaceWith(img)}else{video.removeAttribute('controls');video.removeAttribute('autoplay');video.preload='none';}
    });return clone;
  }
  function prepareTurn(d){
    if(sheet&&sheetDirection===d)return;
    resetCurl();if(!canTurn(d))return;
    const target=page+d*step(),old=turnLeaf(d);if(!old)return;
    const front=snapshot(old);pauseProjectVideos();const back=buildLeaf(leaves[d>0?target:target+step()-1]);
    const faceA=el('div','paper-face paper-front'),faceB=el('div','paper-face paper-back');faceA.append(front);faceB.append(back);
    sheet=el('div','paper-turn-sheet '+(d>0?'forward':'backward')+(step()===1?' single':''));sheet.setAttribute('aria-hidden','true');sheet.append(faceA,faceB);
    old.replaceWith(buildLeaf(leaves[d>0?target+step()-1:target]));stage.append(sheet);sheetDirection=d;sheetAngle=0;
  }
  function turn(d){
    const target=page+d*step();if(!canTurn(d)||turning)return;turning=true;paperSound('page');
    if(reduced.matches){page=target;render();turning=false;return;}
    prepareTurn(d);if(!sheet){page=target;render();turning=false;return;}
    turnAnimation=sheet.animate([{transform:'rotateY('+sheetAngle+'deg)'},{transform:'rotateY('+(d>0?-180:180)+'deg)'}],{duration:Math.max(280,720*(1-Math.abs(sheetAngle)/180)),easing:'cubic-bezier(.3,.1,.2,1)',fill:'forwards'});
    turnAnimation.onfinish=()=>{sheet?.remove();sheet=null;turnAnimation=null;page=target;render();turning=false;};
  }
  prev.addEventListener('click',()=>turn(-1));next.addEventListener('click',()=>turn(1));
  document.getElementById('reader-close').onclick=()=>dialog.close();document.getElementById('reader-x').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{resetCurl();turning=false;spread.querySelectorAll('video').forEach(v=>v.pause());active?.focus({preventScroll:true});finishVideoMusic()});
  // Fragment navigation can return focus to the document after a direct book link opens.
  document.addEventListener('keydown',event=>{
    if(!dialog.open||event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey)return;
    if(event.target.closest('video,select'))return;
    if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
    event.preventDefault();
    turn(event.key==='ArrowLeft'?-1:1);
  });
  narrow.addEventListener('change',()=>{if(dialog.open){resetCurl();turning=false;page=Math.floor(page/step())*step();render()}});
  let touch=null,swiped=false,turning=false;
  const turnLeaf=d=>d>0?spread.lastElementChild:spread.firstElementChild;
  const canTurn=d=>page+d*step()>=0&&page+d*step()<leaves.length;
  function resetCurl(){if(turnAnimation){turnAnimation.onfinish=null;turnAnimation.cancel();turnAnimation=null;}if(sheet){sheet.remove();sheet=null;render();}sheetAngle=0;sheetDirection=0;}
  stage.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'||turning||e.button!==0||e.target.closest('video,button,a'))return;
    const box=stage.getBoundingClientRect();
    touch={x:e.clientX,y:e.clientY,id:e.pointerId,side:e.clientX-box.left<box.width/2?-1:1,drag:false};swiped=false;
  });
  stage.addEventListener('pointermove',e=>{
    if(!touch||e.pointerId!==touch.id||turning)return;
    const dx=e.clientX-touch.x,dy=e.clientY-touch.y;
    if(!touch.drag&&Math.abs(dx)<12)return;
    if(!touch.drag&&Math.abs(dx)<=Math.abs(dy)*1.15)return;
    touch.drag=true;swiped=true;stage.setPointerCapture(e.pointerId);
    const dir=dx<0?1:-1;if(!canTurn(dir)||reduced.matches){resetCurl();return;}
    prepareTurn(dir);if(!sheet)return;sheetAngle=(dir>0?-1:1)*Math.min(120,Math.abs(dx)/stage.clientWidth*220);sheet.style.transform='rotateY('+sheetAngle+'deg)';
    e.preventDefault();
  });
  stage.addEventListener('pointerup',e=>{
    if(!touch||e.pointerId!==touch.id)return;
    const dx=e.clientX-touch.x,dy=e.clientY-touch.y,wasDrag=touch.drag;
    touch=null;
    if(wasDrag){swiped=true;if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.15&&canTurn(dx<0?1:-1)){turn(dx<0?1:-1)}else resetCurl();e.preventDefault();return;}
    const box=stage.getBoundingClientRect(),ratio=(e.clientX-box.left)/box.width,interactive=e.target.closest('video,button,a')||e.ctrlKey||e.metaKey;
    if(Math.abs(dx)<10&&Math.abs(dy)<10&&!interactive){
      const dir=ratio<.5?-1:1;if(canTurn(dir)){swiped=true;turn(dir);}
    }
  });
  stage.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch'){touch=null;if(!turning)resetCurl()}});
  // Native touch gestures: follow the finger across the page, not just edge taps.
  let finger=null;
  stage.addEventListener('touchstart',e=>{
    if(turning||e.touches.length!==1||e.target.closest('video,button,a'))return;
    const p=e.touches[0];finger={x:p.clientX,y:p.clientY,id:p.identifier,drag:false};swiped=false;
  },{passive:true});
  stage.addEventListener('touchmove',e=>{
    if(!finger||turning)return;const p=[...e.touches].find(t=>t.identifier===finger.id);if(!p)return;
    const dx=p.clientX-finger.x,dy=p.clientY-finger.y;
    if(!finger.drag){if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){finger=null;return;}if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.1)return;finger.drag=true;}
    if(e.cancelable)e.preventDefault();swiped=true;
    const dir=dx<0?1:-1;if(!canTurn(dir)||reduced.matches){resetCurl();return;}
    prepareTurn(dir);if(sheet){sheetAngle=(dir>0?-1:1)*Math.min(150,Math.abs(dx)/stage.clientWidth*300);sheet.style.transform='rotateY('+sheetAngle+'deg)';}
  },{passive:false});
  stage.addEventListener('touchend',e=>{
    if(!finger)return;const p=[...e.changedTouches].find(t=>t.identifier===finger.id);if(!p)return;
    const dx=p.clientX-finger.x,dy=p.clientY-finger.y,dragged=finger.drag;finger=null;
    if(dragged||Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)*1.15){
      if(e.cancelable)e.preventDefault();swiped=true;const d=dx<0?1:-1;
      if(Math.abs(dx)>35&&canTurn(d))turn(d);else resetCurl();return;
    }
    if(Math.abs(dx)<10&&Math.abs(dy)<10){const r=stage.getBoundingClientRect(),d=p.clientX<r.left+r.width/2?-1:1;if(canTurn(d)){if(e.cancelable)e.preventDefault();swiped=true;turn(d);}}
  },{passive:false});
  stage.addEventListener('touchcancel',()=>{finger=null;if(!turning)resetCurl()});
  stage.addEventListener('dragstart',e=>{if(!e.target.closest('video'))e.preventDefault()});
  stage.addEventListener('click',e=>{if(swiped){swiped=false;if(!e.target.closest('.video-preview,video,a')){e.preventDefault();e.stopPropagation();}}},true);
  const labels={electricaltest:'Electrical Testing & Validation',vision:'vision.lab',cellwatch:'cellwatch.lab',factory:'factory.lab',gaming:'PIC18 Gaming System',microgrid:'Solarpunk Lab',eco:'Campus Eco Charge',robot:'Plant Surgery Robot',future:'future.me',film:'film.me',minitv:'Mini TV',contest:'RC Gripper Robot',vex:'VEX Robotics'};
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let auto=!reduced.matches,interactionUntil=0,hovered=false,drag=null,hadDrag=false,current=null,scrollFrame=0,shelfVisible=true;
  const originalBooks=[...shelf.querySelectorAll('.book-cover')];
  const coverBooks=()=>[...shelf.querySelectorAll('.book-cover:not([hidden])')];
  const visibleOriginals=()=>originalBooks.filter(book=>!book.hidden);
  let settleTimer=0,touchingShelf=false,shelfFinger=null,manualSlideUntil=0,lastShelfTick=-Infinity;
  function decorate(){
    shelf.querySelectorAll('.book-cover').forEach(book=>{
      const key=book.dataset.project;
      const badge=el('span','book-motion-title');
      badge.setAttribute('aria-hidden','true');
      badge.append(el('span','book-title-text',labels[key]||projects[key].title));
      if(book.dataset.projectDate){
        badge.append(el('span','book-project-date',book.dataset.projectDate));
        book.setAttribute('aria-label',(book.getAttribute('aria-label')||labels[key])+', '+book.dataset.projectDate);
      }
      book.prepend(badge);
      const head=book.querySelector('h3'),kind=book.querySelector('.cover-kind'),sub=book.querySelector('.cover-subtitle');
      if(head&&kind){kind.after(head);if(sub)head.after(sub);head.hidden=true;book.classList.add('title-outside');}
      const photos=book.querySelector('.cover-photos'),lines=book.querySelector('.cover-lines');
      const art=el('div','cover-art');
      if(photos){book.classList.add('photo-cover');photos.before(art);art.append(photos);}else if(lines){book.classList.add('text-cover');lines.replaceWith(art);}else{book.classList.add('text-cover');(sub||head).after(art);if(key==='cellwatch'||key==='factory'){const label=el('div','development-art',key==='cellwatch'?'AFE-001':'PLC / I/O');label.append(el('small','',key==='cellwatch'?'Voltage sensing & filtering':'Inspection & sorting concept'));art.append(label);}}

    });
  }
  decorate();
  function rebuildLoop(){
    shelf.querySelectorAll('[data-loop-copy]').forEach(book=>book.remove());
    const originals=visibleOriginals();
    shelf.classList.toggle('looping',originals.length>1);
    if(originals.length<2)return;
    const copy=book=>{const clone=book.cloneNode(true);clone.dataset.loopCopy='true';clone.removeAttribute('data-category');clone.setAttribute('aria-hidden','true');clone.tabIndex=-1;return clone;};
    shelf.prepend(...originals.map(copy));shelf.append(...originals.map(copy));
  }
  const centerOffset=book=>book.offsetLeft+book.offsetWidth/2-shelf.clientWidth/2;
  function normalizeLoop(){
    if(drag||touchingShelf||!current?.hasAttribute('data-loop-copy'))return;
    const original=visibleOriginals().find(book=>book.dataset.project===current.dataset.project);if(!original)return;
    const shift=centerOffset(original)-centerOffset(current);
    shelf.scrollTo({left:shelf.scrollLeft+shift,behavior:'instant'});current=original;updateShelf();
  }
  function updateShelf(){
    const list=coverBooks();
    if(!list.length)return;
    const center=shelf.scrollLeft+shelf.clientWidth/2;
    let closest=null,best=Infinity;
    list.forEach(book=>{const delta=book.offsetLeft+book.offsetWidth/2-center;const abs=Math.abs(delta);if(abs<best){best=abs;closest=book;}
      const distance=Math.min(1,abs/(book.offsetWidth+42));book.style.setProperty('--book-tilt',Math.max(-8,Math.min(8,delta/75))+'deg');book.style.setProperty('--book-scale',String(1.04-distance*.22));book.style.setProperty('--title-opacity',String(1-distance*.36));book.style.setProperty('--book-drop',distance*21+'px');});
    if(current&&closest&&current.dataset.project!==closest.dataset.project&&performance.now()<manualSlideUntil&&!dialog.open){playShelfTick();}current=closest;list.forEach(book=>book.classList.toggle('is-current',book===closest));

  }
  function centerBook(book,smooth=true){
    if(!book)return;
    shelf.scrollTo({left:centerOffset(book),behavior:smooth&&!reduced.matches?'smooth':'instant'});
  }
  function slide(d,manual=false){normalizeLoop();const list=coverBooks();if(visibleOriginals().length<2)return;const i=list.indexOf(current);const target=list[i+d];if(!target)return;if(manual)markShelfSlide(true);else manualSlideUntil=0;centerBook(target);}
  const bump=()=>{interactionUntil=Date.now()+3500};
  function playShelfTick(){
    const now=performance.now();
    if(dialog.open||now-lastShelfTick<95)return;
    lastShelfTick=now;playEffect(shelfTick);
  }
  const markShelfSlide=(newGesture=false)=>{
    const now=performance.now();
    if(newGesture||now>=manualSlideUntil)playShelfTick();
    manualSlideUntil=now+1800;bump();
  };
  function settleShelf(){updateShelf();if(!drag&&!touchingShelf)manualSlideUntil=0;normalizeLoop();}

  shelf.addEventListener('scroll',()=>{if(!scrollFrame){scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;updateShelf()})}clearTimeout(settleTimer);settleTimer=setTimeout(settleShelf,170)},{passive:true});
  function resizeShelf(){manualSlideUntil=0;const originals=visibleOriginals(),first=originals[0];if(!first)return;const selected=originals.find(book=>book.dataset.project===current?.dataset.project)||first;shelf.style.setProperty('--shelf-pad',originals.length>1?'7px':Math.max(7,(shelf.clientWidth-first.offsetWidth)/2)+'px');centerBook(selected,false);updateShelf();}
  window.addEventListener('resize',resizeShelf);rebuildLoop();requestAnimationFrame(resizeShelf);
  shelf.addEventListener('mouseenter',()=>hovered=true);shelf.addEventListener('mouseleave',()=>{hovered=false;bump()});
  shelf.addEventListener('touchstart',e=>{touchingShelf=true;bump();const f=e.touches[0];shelfFinger=f?{x:f.clientX,y:f.clientY,sliding:false}:null;},{passive:true});shelf.addEventListener('touchmove',e=>{const f=e.touches[0];if(!shelfFinger||!f)return;const dx=f.clientX-shelfFinger.x,dy=f.clientY-shelfFinger.y;if(Math.abs(dx)>6&&Math.abs(dx)>Math.abs(dy)){markShelfSlide(!shelfFinger.sliding);shelfFinger.sliding=true;}},{passive:true});shelf.addEventListener('touchend',()=>{touchingShelf=false;shelfFinger=null;clearTimeout(settleTimer);settleTimer=setTimeout(settleShelf,170)},{passive:true});shelf.addEventListener('touchcancel',()=>{touchingShelf=false;shelfFinger=null;clearTimeout(settleTimer);settleTimer=setTimeout(settleShelf,170)},{passive:true});shelf.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>1){markShelfSlide();}else if(e.shiftKey&&Math.abs(e.deltaY)>1){e.preventDefault();markShelfSlide();shelf.scrollBy({left:e.deltaY*(e.deltaMode===1?16:1),behavior:'instant'});}},{passive:false});shelf.addEventListener('focusin',bump);
  shelf.addEventListener('keydown',e=>{if(e.target!==shelf&&!e.target.classList.contains('book-cover'))return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();bump();slide(e.key==='ArrowLeft'?-1:1,true)}});
  document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{current=null;manualSlideUntil=0;bump();rebuildLoop();requestAnimationFrame(resizeShelf)}));
  shelf.addEventListener('pointerdown',e=>{bump();if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,y:e.clientY,left:shelf.scrollLeft};hadDrag=false});
  shelf.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(e.clientY-drag.y)*1.3){markShelfSlide(!hadDrag);hadDrag=true;shelf.setPointerCapture(e.pointerId);shelf.style.scrollSnapType='none';shelf.scrollLeft=drag.left-dx;e.preventDefault()}});
  const endDrag=()=>{drag=null;shelf.style.scrollSnapType='';bump();};
  shelf.addEventListener('pointerup',endDrag);shelf.addEventListener('pointercancel',endDrag);shelf.addEventListener('lostpointercapture',endDrag);
  shelf.addEventListener('click',e=>{if(hadDrag){e.preventDefault();e.stopPropagation();hadDrag=false}},true);
  if('IntersectionObserver'in window)new IntersectionObserver(entries=>{shelfVisible=entries[0].isIntersecting},{threshold:.35}).observe(shelf);
  function openLinkedProject(key){
    const button=originalBooks.find(book=>book.dataset.project===key);
    if(!button)return false;
    if(button.hidden)document.querySelector('[data-filter="all"]')?.click();
    openBook(button);return true;
  }
  document.querySelectorAll('[data-open-project]').forEach(link=>link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    if(openLinkedProject(link.dataset.openProject)){event.preventDefault();active=link;}
  }));
  const linkedProject=new URLSearchParams(location.search).get('project');
  if(linkedProject)requestAnimationFrame(()=>{
    if(!openLinkedProject(linkedProject))return;
    const focusReader=()=>requestAnimationFrame(()=>{
      if(dialog.open&&!dialog.contains(document.activeElement))stage.focus({preventScroll:true});
    });
    if(document.readyState==='complete')focusReader();
    else window.addEventListener('load',focusReader,{once:true});
  });
  setInterval(()=>{if(auto&&!hovered&&!drag&&!dialog.open&&!document.hidden&&shelfVisible&&Date.now()>interactionUntil&&!shelf.closest('[hidden]'))slide(1)},2000);
})();
