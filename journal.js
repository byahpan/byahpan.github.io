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
        '**Limitations:** No exported oscilloscope traces or calibrated component tolerances are available in the reviewed evidence. Numerical simulation-to-bench error is not claimed.',
        '**Next tests:** Record measured R, L and C; use matching stimulus and probe settings; export traces; compare peak overshoot, damped period and decay envelope with theory.'
      ],'')
    ],
/* ELECTRICAL-TESTING:book:END */

    gaming:[collage('PIC18 course platform',photo('pic18-reference.png','Reference image of the PIC18 course board; not a photo of the completed game.')),notes('Integration and testing','The coursework combined display, memory, sound and input peripherals.',['Configure SPI and MCU peripherals in MPLAB X.','Debug embedded C firmware and verify each peripheral.'],'Fall 2026')],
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
      collage('Out in the field',video('uga-field-demo.mp4','Stereo depth camera recording from the research presentation.')),
      notes('My contribution','Most of my work was on the three-axis gantry. I learned how much patience it takes to get mechanical assembly, wiring and motor control working together.',['Motor control, fabrication, mechanical assembly, harnesses and continuity checks.','Plant perception and intervention were broader research goals, not completed individual contributions.'],'May–August 2026')
    ],
    future: [
      collage('The first screen',photo('future-display.jpg','E-ink interface.'),photo('future-testing.jpg','Testing the device on the workbench.')),
      collage('Living with the little screen',photo('future-handheld.jpg','Handheld display.'),photo('future-detail.jpg','Prototype detail.'),photo('future-finish.jpg','Later iteration.')),
      notes('Under the hood','I wrote the firmware so the device could remember my routines without needing an internet connection.',['ESP32-S3 and PlatformIO firmware.','Touch controls, local tracking and timers.','Low-power operation and refresh behavior remain active development areas.'],'')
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
      notes('What worked and what did not','A 320 × 240 LCD plays converted video from a Raspberry Pi.',['Audio amplification and physical button experiments.','Audio-video synchronization and button integration remained in progress.'],'')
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
      notes('What the simulation can show','I can change generation, demand and priorities and watch the island respond. It is a way to explore the behavior of a microgrid, not a real power system.',['Manual control remains available without hardware.','Optional serial input can map a PIC18 potentiometer to simulated solar output.','This is an educational model, not a deployed electrical system.'],'')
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
const editorialData = {"vision": {"summary": "I wanted to see if computer vision could help engineers inspect circuit boards without manually checking every component. So I built an experimental optical inspection system.", "points": ["**The challenge:** Comparing two PCB photographs that do not perfectly align.", "**My approach:** OpenCV image alignment, YOLO component detection and component matching.", "**The prototype:** A Flask interface that presents inspection results for human review."], "next": "I would like to turn this into a real-time inspection station with controlled lighting, a fixed camera and more reliable component verification."}, "microgrid": {"summary": "I have always been curious about how renewable energy could change the way we live. Solarpunk Lab became my way of exploring that idea through an interactive island simulation.", "points": ["**The question:** What happens when electricity demand exceeds generation?", "**What I built:** A browser-based simulation of generation, storage and load priorities.", "**Hardware exploration:** Optional PIC18 potentiometer input."], "next": "I want to explore more realistic battery models, changing weather conditions and hardware-in-the-loop experiments."}, "eco": {"summary": "Joshua and I wanted to build a solar charging station that could work on campus without relying on an internet connection. My focus was the electronics and embedded monitoring system.", "points": ["**My role:** Lead systems engineering and custom PCB development.", "**Hardware:** Solar panels, MPPT charge controller, battery and PIC18 microcontroller.", "**Progress:** Controller communication and separate LCD bench testing."], "next": "The next challenge is bringing the monitoring system together, calibrating the sensors and validating charging performance outdoors."}, "robot": {"summary": "During my summer at the University of Georgia, I worked on a mobile agricultural research robot. It was an opportunity to learn how mechanical design, electronics and motor control come together in a real research environment.", "points": ["**My contribution:** Three-axis gantry assembly and motor control.", "**Hands-on work:** CNC machining, wiring, harness assembly and continuity testing.", "**Hardware:** Stepper motors, motor drivers and microcontroller-based control."], "next": "The experience made me interested in improving motion accuracy, reliability and coordination between mechanical and electrical subsystems."}, "future": {"summary": "I found myself checking my phone for simple things and getting distracted. I wanted to build a small device that would help me spend less time looking at my phone.", "points": ["**Hardware:** XIAO ESP32-S3 and an e-ink touchscreen.", "**Software:** Offline tracking, timers and daily routines.", "**Design goal:** Make technology useful without making it distracting."], "next": "I want to improve battery life, display refresh behavior and make the interface easier to use every day."}, "film": {"summary": "I love the feeling of old film photographs. Instead of buying another camera, I wanted to experiment with the camera I already owned and see how much of that experience I could recreate through software.", "points": ["**Hardware:** DJI Osmo Action 4 as a camera input.", "**Software:** Python, OpenCV and real-time color processing.", "**Design:** A custom digital viewfinder inspired by film photography."], "next": "I want to improve the color processing, physical camera controls and the overall capture experience."}, "minitv": {"summary": "I wanted something a little unusual for Christmas break, so I decided to build my own miniature television. A simple idea turned into an interesting experiment with embedded video playback.", "points": ["**Hardware:** Raspberry Pi and a 320 x 240 LCD.", "**Challenge:** Converting video and displaying frames efficiently.", "**Progress:** Video playback worked; audio synchronization and controls remained in development."], "next": "I would improve audio-video synchronization, integrate physical buttons and design a complete enclosure."}, "contest": {"summary": "Elijah and I built a radio-controlled robot for our university engineering competition. Getting the gripper and drivetrain to work together took plenty of trial and error.", "points": ["**Hardware:** Arduino, radio control and custom mechanical parts.", "**Engineering challenge:** Reliable movement and object manipulation.", "**Result:** We reached the final round of the competition."], "next": "I would focus on improving gripper alignment, mechanical reliability and testing under competition conditions."}, "vex": {"summary": "I joined our university robotics team because I wanted more experience building robots with other engineers. It gave me another opportunity to learn through hands-on teamwork.", "points": ["**Experience:** Drivetrain and manipulator assembly.", "**Technical exposure:** Robot programming and mechanical integration.", "**What mattered:** Learning how different subsystems work together."], "next": "I want to become more confident in robot control, autonomous behavior and mechanical design."}};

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
        notes('Teaching a computer to see',
            'Before comparing components, I needed to align the photographs so that perspective differences would not interfere with the inspection.',
            [
                'OpenCV feature matching and image alignment.',
                'YOLO detection of electronic components.',
                'Comparison between reference and test detections.'
            ], ''
        ),
        collage('From detection to inspection',
            other('vision-lab/static/detection.jpg','AI component detection'),
            other('vision-lab/static/inspection.jpg','Inspection results')
        ),
        notes('What actually worked',
            'The prototype detected 24 reference components and 18 test components.',
            [
                '15 matched detections.',
                '9 potentially missing components.',
                '3 unexpected detections.'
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
const recruiterRecords = {"vision": ["Computer vision for electronic assembly inspection.", "Designed the detection, alignment and inspection workflow.", "Python, OpenCV, YOLO, Flask.", "24 reference and 18 test detections; 15 matches, 9 potentially missing and 3 unexpected detections. Human verification required.", "Validate detection reliability with more labeled PCB images.", "vision-lab/static/inspection.jpg"], "microgrid": ["An interactive experiment in renewable energy management.", "Developed the microgrid simulation and hardware input interface.", "JavaScript, energy modeling, optional PIC18 input.", "Interactive generation, storage and load-priority simulation.", "Test more realistic battery models and hardware integration.", "assets/solarpunk-landscape.jpg"], "eco": ["Offline solar charging and embedded monitoring for campus use.", "Lead systems engineering and PCB development.", "PIC18F47Q84, INA240, KiCad, RS-485 Modbus, 30 A MPPT, 12 V / 20 Ah battery, 220 W rated PV.", "Controller communication and LCD bench demonstrations.", "Validate sensing, telemetry and outdoor charging performance.", "assets/journal/eco-field-0083.jpg"], "robot": ["Agricultural robotics research at the University of Georgia.", "Gantry assembly, motor control and electrical integration.", "NEMA 23 steppers, DM556T drivers, Arduino Mega 2560, CNC, wiring and mechanical fabrication.", "Hands-on development and bench testing of the gantry.", "Measure positioning repeatability and motion reliability.", "assets/journal/uga-gantry-assembly.jpg"], "future": ["An offline e-ink device built to reduce phone distractions.", "Firmware development and touchscreen interface design.", "ESP32-S3, e-ink, PlatformIO.", "Functional tracking and timer prototype.", "Measure power consumption and improve display refresh.", "assets/journal/future-display.jpg"], "film": ["A digital camera experiment inspired by analog photography.", "Real-time image processing and custom viewfinder development.", "Python, OpenCV, DJI camera.", "Live camera feed with selectable color treatments.", "Improve processing performance and physical controls.", "assets/journal/film-camera.jpg"], "minitv": ["A miniature television built around a Raspberry Pi.", "Embedded video playback and hardware integration.", "Raspberry Pi, RGB565, FFmpeg, LCD.", "Functional LCD video playback.", "Improve audio synchronization and physical controls.", "assets/journal/mini-tv-display.jpg"], "contest": ["A radio-controlled robot designed for object manipulation.", "Robot assembly and gripper integration with my teammate.", "Arduino, radio control, 3D printing.", "Reached the final round of the engineering competition.", "Improve gripper repeatability and mechanical reliability.", "assets/journal/rc-gripper-03.jpg"], "vex": ["Hands-on university team robotics development.", "Contributed to drivetrain and manipulator assembly.", "VEX robotics, C programming, mechanical integration.", "Practical experience working on a team robot.", "Develop stronger autonomous control and testing skills.", "assets/journal/vex-team-1.jpg"]};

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
        last.title='Next engineering challenge';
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
    "summary": "University of Georgia undergraduate research · integrating a three-axis gantry with an agricultural mobile robot.",
    "contribution": "Gantry assembly, stepper motor setup, machining, electrical wiring and continuity checks.",
    "tools": "NEMA 23 steppers, DM556T drivers, Arduino Mega 2560, Inventor CAD, CNC and hand tools.",
    "approach": "Integrate independent motion axes, driver wiring and mechanical supports; check connections before motion.",
    "implementation": "Assemble rails and gantry, fit motors, connect drivers and controller, and work with the research team.",
    "testing": "Bench motor and driver movement demonstrations; continuity checks and mechanical fit checks.",
    "challenge": "Mechanical alignment, wiring and coordinated motion must work together.",
    "result": "Documented gantry assembly and motor movement. The broader plant-surgery research was a team objective, not my individual completed system.",
    "evidence": "Research CAD, control hardware illustration, assembly and machining photos, motion video and presentation in this book.",
    "next": "Measure axis repeatability and cable reliability through repeated motion tests."
  },
  "eco": {
    "status": "Ongoing prototype",
    "summary": "Design an offline campus solar charging station with embedded electrical monitoring.",
    "contribution": "Lead systems engineering and PCB development with teammate Joshua Novotny.",
    "tools": "KiCad, PIC18F47Q84, INA240, RS-485 Modbus, EPEVER TRIRON 3210N MPPT, 12 V / 20 Ah battery.",
    "approach": "Keep energy conversion in the charge controller; use a separate monitoring board for sensing and telemetry.",
    "implementation": "Two 110 W PV panels, battery and controller; Revision G monitoring schematic, PCB layout and LCD prototype.",
    "testing": "Controller-to-PC communication and separate PIC18 LCD bench demonstrations; outdoor equipment setup.",
    "challenge": "Standalone telemetry, sensor calibration and integrated firmware are unresolved.",
    "result": "Documented separate bench demonstrations; no claim of fully integrated charging validation or delivered-energy measurements.",
    "evidence": "System diagram, Revision G schematic and layout, sensing design, LCD and hardware photos, outdoor test videos.",
    "next": "Complete board verification, calibrate current and voltage sensing, log measured charging performance."
  },
  "electricaltest": {
    "status": "Coursework completed",
    "summary": "Characterize RL and RLC transient behavior through calculation, NI Multisim simulation and bench instrumentation.",
    "contribution": "Circuit modeling, handwritten analysis and waveform characterization; Lab 10 with Elijah Nicholson.",
    "tools": "NI Multisim, virtual Tektronix scope, physical Keysight DSOX1102G oscilloscope, function generator, breadboard.",
    "approach": "Predict equivalent inductance, time constants and damping; vary resistance and compare waveform behavior.",
    "implementation": "Lab 9 three RL branches; Lab 10 series RLC at 1 kΩ, 500 Ω, 200 Ω and 100 Ω in simulation; documented 100 Ω physical assembly.",
    "testing": "Four RLC simulation cases; compare the 100 Ω simulated transient qualitatively with the Keysight bench recording.",
    "challenge": "The RL capture time scale cannot resolve calculated microsecond transients; physical input differs from ideal simulation.",
    "result": "1 kΩ critical damping and three underdamped cases predicted; ringing increases as resistance decreases. Physical 100 Ω ringing observed.",
    "evidence": "Original notebook, schematics, virtual scope traces, breadboard photo, bench scope photo and ideal-model table.",
    "next": "Repeat all resistance cases on the bench; record component values, instrument settings, exported traces and quantitative error."
  },
  "vision": {
    "status": "Recorded demo",
    "summary": "Explore camera-based PCB component detection and comparison as a human-reviewed inspection aid.",
    "contribution": "Developed an experimental detection, image alignment and component-matching workflow.",
    "tools": "Python, OpenCV, YOLO, Flask prototype; browser-hosted demo.",
    "approach": "Align reference and test images before comparing detected component classes and locations.",
    "implementation": "Capture/display reference and test boards; surface matching and potentially missing or unexpected detections.",
    "testing": "Recorded comparison: 24 reference detections, 18 test detections, 15 matches, 9 potentially missing, 3 unexpected.",
    "challenge": "Perspective, lighting, and detection uncertainty can create false differences.",
    "result": "Recorded inspection workflow, not verified accuracy or automated production acceptance testing.",
    "evidence": "Reference and test board photographs, detection/inspection visualizations and interactive demo.",
    "next": "Collect labeled images, control imaging conditions and compare detections with manually verified components."
  },
  "gaming": {
    "status": "Coursework",
    "summary": "Integrate display, memory, audio and physical controls on a PIC18 microcontroller platform.",
    "contribution": "MCU peripheral configuration and embedded C firmware debugging.",
    "tools": "PIC18, MPLAB X, SPI LCD, EEPROM and audio amplifier.",
    "approach": "Bring up each peripheral independently before integrating input, display and memory.",
    "implementation": "Configure the course hardware and firmware interfaces.",
    "testing": "Peripheral debugging in coursework; the public reference board image is not evidence of a finished game.",
    "challenge": "Peripheral integration and timing require careful debugging.",
    "result": "Documented embedded integration coursework, not a validated finished product.",
    "evidence": "Course platform reference image and linked course board repository in Code & experiments.",
    "next": "Publish original firmware, wiring details and individual peripheral test results where permitted."
  },
  "contest": {
    "status": "Competition completed",
    "summary": "Build an Arduino-controlled mobile robot capable of object manipulation in a university competition.",
    "contribution": "Robot assembly and custom gripper integration with teammate Elijah.",
    "tools": "Arduino, radio control, 3D-printed mechanical parts.",
    "approach": "Combine drivetrain control with a manipulator and iteratively adjust its alignment.",
    "implementation": "Assemble chassis, onboard electronics, radio control and printed gripper components.",
    "testing": "Competition trials and motion footage; reached the final round.",
    "challenge": "Gripper alignment and reliable object manipulation.",
    "result": "Built and operated the competition robot; final-round participation, not a competition win.",
    "evidence": "Team/build photos, electronics and chassis views, competition videos.",
    "next": "Measure grab success rate over repeated trials and improve alignment and mechanical durability."
  },
  "vex": {
    "status": "Team participation",
    "summary": "Develop hands-on experience integrating mechanical and control subsystems on a university VEX robot.",
    "contribution": "Helped with drivetrain and manipulator assembly; learned within the team.",
    "tools": "VEX robotics hardware, C programming exposure, mechanical assembly.",
    "approach": "Assemble and integrate mechanical components with the team's existing system.",
    "implementation": "Contributed to workshop assembly sessions.",
    "testing": "Team session and competition-field observations; no individual performance test dataset.",
    "challenge": "Coordinating drivetrain, manipulator and control subsystems.",
    "result": "Team robotics integration experience, not ownership of the complete robot.",
    "evidence": "Original workshop images and December team video.",
    "next": "Build repeatable drivetrain and manipulator tests and document my own control code."
  },
  "cellwatch": {
    "status": "Early development · unvalidated",
    "summary": "Independent battery electronics project exploring analog sensing, filtering, protection and embedded diagnostics.",
    "contribution": "Started AFE-001, a voltage-sensing and filtering circuit development project.",
    "tools": "KiCad and PIC18F47Q84 course board planned for integration.",
    "approach": "Begin with low-voltage simulated sources and calculate sensing ratios and filter response before hardware testing.",
    "implementation": "Initial AFE-001 schematic development; PCB fabrication and firmware integration are not yet demonstrated.",
    "testing": "No completed hardware or live-battery testing claimed.",
    "challenge": "Select and verify scaling, input range, protection and component tolerances.",
    "result": "Early design work only; no fabricated or validated battery electronics board claimed.",
    "evidence": "Development scope and circuit identifier; original schematic and validation records are not yet published here.",
    "next": "Complete schematic review and simulation, then PCB review and safe low-voltage bench characterization."
  },
  "factory": {
    "status": "Planning · unvalidated",
    "summary": "A planned miniature inspection and sorting system to learn industrial automation through a practical project.",
    "contribution": "Defined a learning and prototype scope for PLC-based inspection and sorting.",
    "tools": "PLC ladder logic, Structured Text, digital/analog I/O and HMI are learning targets, not verified deployed capabilities.",
    "approach": "Define a small process, its inputs/outputs, sequence, timing, interlocks and fault handling.",
    "implementation": "Planning stage; hardware and PLC integration are not yet demonstrated.",
    "testing": "No physical PLC validation, automated hardware testing or production operation claimed.",
    "challenge": "Select suitable controller and sensors; define safe and repeatable fault cases.",
    "result": "Development plan only.",
    "evidence": "Project concept and planned workflow; original implementation and test evidence will be added when available.",
    "next": "Create the I/O list and sequence, simulate logic, then document a small physical prototype and repeatable tests."
  },
  "microgrid": {
    "status": "Interactive simulation",
    "summary": "Explore renewable generation, storage and load prioritization with an educational microgrid simulator.",
    "contribution": "Built the interactive browser simulation and optional PIC18 input interface.",
    "tools": "JavaScript, energy modeling, optional Web Serial and PIC18 potentiometer.",
    "approach": "Allocate simulated power to loads by priority and update battery energy over time.",
    "implementation": "Interactive island, manual controls and optional mapped serial input.",
    "testing": "Change generation and demand and observe simulated responses; not real electrical switching.",
    "challenge": "Battery behavior and hardware integration are simplified.",
    "result": "Interactive educational demonstration of dispatch, not a deployed microgrid.",
    "evidence": "Live demo, original videos and illustrative energy equations.",
    "next": "Test realistic battery models and repeatable serial-input scenarios."
  },
  "future": {
    "status": "Ongoing prototype",
    "summary": "Build a small offline e-ink companion for routines without phone distractions.",
    "contribution": "Firmware development and touchscreen interface design.",
    "tools": "ESP32-S3, e-ink display, PlatformIO.",
    "approach": "Keep routine tracking local and make the interface focused and low-power.",
    "implementation": "Integrate display, touch input, timers and tracking firmware.",
    "testing": "Prototype interface and timer/tracking demonstrations.",
    "challenge": "Display refresh, sleep behavior and power consumption.",
    "result": "Functional prototype features; battery performance is not yet characterized.",
    "evidence": "Display, bench and handheld prototype photographs.",
    "next": "Measure standby/active current and improve refresh and touch responsiveness."
  },
  "film": {
    "status": "Ongoing prototype",
    "summary": "Create a live digital viewfinder with selectable film-inspired color processing.",
    "contribution": "Developed the image-processing experiment and viewfinder interface.",
    "tools": "Python, OpenCV, DJI Osmo Action 4 webcam input.",
    "approach": "Process live frames with selectable color treatments before capture.",
    "implementation": "Integrate live camera input, filters and control experiments.",
    "testing": "Recorded live camera feed and visual comparison of filters.",
    "challenge": "Real-time processing and physical controls need further refinement.",
    "result": "Working live-feed prototype, not a calibrated imaging system.",
    "evidence": "Original camera footage, color examples and interface demonstrations.",
    "next": "Measure frame-processing speed and improve capture controls."
  },
  "minitv": {
    "status": "Ongoing prototype",
    "summary": "Build a miniature Raspberry Pi display and playback device.",
    "contribution": "Embedded playback integration, display wiring and audio/control experiments.",
    "tools": "Raspberry Pi, 320 × 240 LCD, RGB565, FFmpeg, speaker and pushbuttons.",
    "approach": "Convert video into a display-friendly pixel format and manage data throughput.",
    "implementation": "Integrate LCD wiring and software video playback; experiment with audio and buttons.",
    "testing": "Recorded working LCD video playback.",
    "challenge": "Audio-video synchronization, frame rate and button integration.",
    "result": "LCD playback demonstrated; complete audio/control integration remains unfinished.",
    "evidence": "Original playback recording, wiring and bench photographs, illustrative throughput calculation.",
    "next": "Measure sustainable frame rate and finish synchronized audio and controls."
  }
};
function engineeringIntro(key, project) {
  const record = engineeringCases[key];
  if (!record) return null;
  const title = key==='robot' ? 'Plant Surgery Robot' : key==='eco' ? 'Campus Eco Charge' : key==='vision' ? 'vision.lab · PCB Component Detection' : project.title;
  return {type:'text',intro:true,title,kicker:project.kind+' · '+record.status,
    text:record.summary,points:['**My contribution:** '+record.contribution,'**Tools and equipment:** '+record.tools],
    link:key==='microgrid'?'solarpunk.html':key==='vision'?'vision-lab/index.html':null};
}
function engineeringPages(key) {
  const r=engineeringCases[key];
  if(!r)return [];
  const approach=notes('Engineering approach','',[
    '**Design decision:** '+r.approach,'**Implementation:** '+r.implementation,
    '**Testing and validation:** '+r.testing,'**Challenges:** '+r.challenge
  ],'');
  const evidence=notes('Results and evidence','',[
    '**Result:** '+r.result,'**Technical evidence:** '+r.evidence,'**Next steps:** '+r.next
  ],'');
  if(key==='gaming')evidence.sourceLink=['Course board repository','https://github.com/byahpan/TNU_PIC18F_Microcontroller_Board'];
  return [approach,evidence];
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
    "title": "A few calculations",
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
    "title": "Things I had to think about",
    "entries": [
      {
        "label": "E-ink",
        "text": "The screen doesn't need to refresh continuously. I had to decide when it should update."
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
    "title": "The camera behind the colors",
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
    "title": "Why playback was tricky",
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
      if(data.picture==='assets/solarpunk-landscape.jpg'){
        // The original artwork is stored sideways; match the cover and simulator rotation.
        const frame=el('div','reader-landscape-picture');
        const img=el('img');img.src=data.picture;img.alt='Illustrated green valley and blue sky';
        frame.append(img);leaf.append(frame);
      }else{
        const img=el('img','reader-cover-picture');img.src=data.picture;img.alt='Project photograph';leaf.append(img);
      }
    }
    if(data.link){const a=el('a','reader-live-link','Open interactive demo ↗');a.href=data.link;leaf.append(a)}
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
    const cover=button.querySelector('.cover-main');
    const first=engineeringIntro(key,p)||{type:'text',intro:true,title:p.title,kicker:p.kind,text:p.summary,points:p.points,link:key==='microgrid'?'solarpunk.html':key==='vision'?'vision-lab/index.html':null};
    const pages=books[key]||[];
    const overview=engineeringPages(key);leaves=[first,...overview,...pages];if(technical[key])leaves.splice(Math.min(2+overview.length,leaves.length),0,{type:'blueprint',...technical[key]});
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
  dialog.addEventListener('keydown',e=>{if(e.target.closest('video'))return;if(e.key==='ArrowLeft'){e.preventDefault();turn(-1)}else if(e.key==='ArrowRight'){e.preventDefault();turn(1)}});
  narrow.addEventListener('change',()=>{if(dialog.open){resetCurl();turning=false;page=Math.floor(page/step())*step();render()}});
  let touch=null,swiped=false,turning=false;
  const turnLeaf=d=>d>0?spread.lastElementChild:spread.firstElementChild;
  const canTurn=d=>page+d*step()>=0&&page+d*step()<leaves.length;
  function resetCurl(){if(turnAnimation){turnAnimation.cancel();turnAnimation=null;}if(sheet){sheet.remove();sheet=null;render();}sheetAngle=0;sheetDirection=0;}
  stage.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'||turning||e.button!==0||e.target.closest('video,button,.reader-live-link,.tech-ref'))return;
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
    const box=stage.getBoundingClientRect(),ratio=(e.clientX-box.left)/box.width,interactive=e.target.closest('video,button,.reader-live-link,.tech-ref')||e.ctrlKey||e.metaKey;
    if(Math.abs(dx)<10&&Math.abs(dy)<10&&!interactive){
      const dir=ratio<.5?-1:1;if(canTurn(dir)){swiped=true;turn(dir);}
    }
  });
  stage.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch'){touch=null;resetCurl()}});
  // Native touch gestures: follow the finger across the page, not just edge taps.
  let finger=null;
  stage.addEventListener('touchstart',e=>{
    if(turning||e.touches.length!==1||e.target.closest('video,button,.reader-live-link,.tech-ref'))return;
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
  stage.addEventListener('click',e=>{if(swiped){swiped=false;if(!e.target.closest('.video-preview,video')){e.preventDefault();e.stopPropagation();}}},true);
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
  if(linkedProject)requestAnimationFrame(()=>openLinkedProject(linkedProject));
  setInterval(()=>{if(auto&&!hovered&&!drag&&!dialog.open&&!document.hidden&&shelfVisible&&Date.now()>interactionUntil&&!shelf.closest('[hidden]'))slide(1)},2000);
})();
