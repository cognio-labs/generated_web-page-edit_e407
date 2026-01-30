<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BrightSmile Dental | Modern Family Dentistry</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; }
        .gradient-text {
            background: linear-gradient(135deg, #2563eb 0%, #3b82f6 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .hero-pattern {
            background-image: radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0);
            background-size: 40px 40px;
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
    </style>
</head>
<body class="bg-slate-50 font-sans antialiased">

    <!-- Navigation -->
    <nav class="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-20 items-center">
                <div class="flex items-center cursor-pointer group">
                    <div class="bg-blue-600 p-2 rounded-lg mr-3 group-hover:scale-110 transition-transform">
                        <i class="fas fa-tooth text-white text-2xl"></i>
                    </div>
                    <span class="text-2xl font-bold text-slate-800 tracking-tight">BrightSmile</span>
                </div>
                <div class="hidden md:flex space-x-8 font-medium text-slate-600">
                    <a href="#services" class="hover:text-blue-600 transition-colors">Services</a>
                    <a href="#about" class="hover:text-blue-600 transition-colors">About Us</a>
                    <a href="#team" class="hover:text-blue-600 transition-colors">Our Team</a>
                    <a href="#testimonials" class="hover:text-blue-600 transition-colors">Reviews</a>
                    <a href="#faq" class="hover:text-blue-600 transition-colors">FAQ</a>
                </div>
                <div class="flex items-center space-x-4">
                    <span class="hidden lg:block text-sm text-slate-500"><i class="fas fa-phone text-blue-600 mr-2"></i>(555) 123-4567</span>
                    <a href="#contact" class="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">Book Now</a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <header class="relative bg-white overflow-hidden hero-pattern">
        <div class="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col md:flex-row items-center relative">
            <div class="md:w-1/2 mb-12 md:mb-0 z-10">
                <div class="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                    <i class="fas fa-star mr-2"></i>Rated #1 Dental Clinic in NY
                </div>
                <h1 class="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
                    Your Dream Smile <br><span class="gradient-text">Made Reality.</span>
                </h1>
                <p class="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
                    Experience world-class dental care with a gentle touch. From routine cleanings to advanced cosmetic procedures, we help you achieve the smile you've always wanted.
                </p>
                <div class="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                    <button class="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                        Schedule Consultation
                    </button>
                    <button class="border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-full font-bold hover:bg-white hover:border-blue-300 transition flex items-center justify-center">
                        <i class="fas fa-play-circle mr-2 text-blue-600"></i>Watch Our Story
                    </button>
                </div>
                
                <div class="mt-8 flex items-center space-x-6 text-sm text-slate-500">
                    <div class="flex items-center">
                        <i class="fas fa-check-circle text-green-500 mr-2"></i>Insurance Accepted
                    </div>
                    <div class="flex items-center">
                        <i class="fas fa-check-circle text-green-500 mr-2"></i>0% Financing
                    </div>
                    <div class="flex items-center">
                        <i class="fas fa-check-circle text-green-500 mr-2"></i>Emergency Walk-ins
                    </div>
                </div>
            </div>
            <div class="md:w-1/2 relative z-10">
                <div class="relative">
                    <img src="https://images.unsplash.com/photo-1629909608135-ca29ed9c4bb0?auto=format&fit=crop&q=80&w=800" alt="Modern Dental Office" class="rounded-3xl shadow-2xl">
                    <div class="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden lg:block border border-slate-100">
                        <div class="flex items-center space-x-4">
                            <div class="bg-green-100 p-3 rounded-full">
                                <i class="fas fa-shield-alt text-green-600 text-xl"></i>
                            </div>
                            <div>
                                <p class="font-bold text-slate-800">Safe & Sterile</p>
                                <p class="text-sm text-slate-500">ADA Compliant Protocol</p>
                            </div>
                        </div>
                    </div>
                    <div class="absolute -top-6 -right-6 bg-blue-600 text-white p-6 rounded-2xl shadow-xl hidden lg:block">
                        <div class="text-center">
                            <p class="text-3xl font-bold">15+</p>
                            <p class="text-sm opacity-90">Years Experience</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <!-- Stats Bar -->
    <section class="bg-blue-600 py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                <div>
                    <p class="text-4xl font-bold mb-2">10k+</p>
                    <p class="text-blue-100">Happy Patients</p>
                </div>
                <div>
                    <p class="text-4xl font-bold mb-2">15+</p>
                    <p class="text-blue-100">Years Experience</p>
                </div>
                <div>
                    <p class="text-4xl font-bold mb-2">50+</p>
                    <p class="text-blue-100">Dental Awards</p>
                </div>
                <div>
                    <p class="text-4xl font-bold mb-2">24/7</p>
                    <p class="text-blue-100">Emergency Care</p>
                </div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex flex-col lg:flex-row items-center gap-16">
                <div class="lg:w-1/2">
                    <div class="grid grid-cols-2 gap-4">
                        <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" class="rounded-2xl shadow-lg w-full h-64 object-cover">
                        <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400" class="rounded-2xl shadow-lg w-full h-64 object-cover mt-8">
                    </div>
                </div>
                <div class="lg:w-1/2">
                    <span class="text-blue-600 font-semibold uppercase tracking-wider text-sm">Why Choose Us</span>
                    <h2 class="text-4xl font-bold text-slate-900 mt-2 mb-6">We Care About Your Comfort & Health</h2>
                    <p class="text-slate-600 mb-6 leading-relaxed">
                        At BrightSmile Dental, we combine cutting-edge technology with compassionate care. Our state-of-the-art facility is designed to make your visit as comfortable and stress-free as possible.
                    </p>
                    
                    <div class="space-y-4">
                        <div class="flex items-start">
                            <div class="bg-blue-100 p-2 rounded-lg mr-4 mt-1">
                                <i class="fas fa-microscope text-blue-600"></i>
                            </div>
                            <div>
                                <h4 class="font-bold text-slate-800">Advanced Technology</h4>
                                <p class="text-slate-600 text-sm">Digital X-rays, 3D imaging, and laser dentistry for precise treatments.</p>
                            </div>
                        </div>
                        <div class="flex items-start">
                            <div class="bg-blue-100 p-2 rounded-lg mr-4 mt-1">
                                <i class="fas fa-couch text-blue-600"></i>
                            </div>
                            <div>
                                <h4 class="font-bold text-slate-800">Spa-Like Experience</h4>
                                <p class="text-slate-600 text-sm">Noise-canceling headphones, massage chairs, and aromatherapy.</p>
                            </div>
                        </div>
                        <div class="flex items-start">
                            <div class="bg-blue-100 p-2 rounded-lg mr-4 mt-1">
                                <i class="fas fa-user-md text-blue-600"></i>
                            </div>
                            <div>
                                <h4 class="font-bold text-slate-800">Expert Team</h4>
                                <p class="text-slate-600 text-sm">Harvard-trained dentists with specialized expertise in cosmetic procedures.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="py-20 bg-slate-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <span class="text-blue-600 font-semibold uppercase tracking-wider text-sm">Our Services</span>
                <h2 class="text-4xl font-bold text-slate-900 mt-2">Comprehensive Dental Care</h2>
                <p class="text-slate-600 mt-4 max-w-2xl mx-auto">From preventive care to complete smile makeovers, we offer a full range of dental services under one roof.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Service 1 -->
                <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:-translate-y-1">
                    <div class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                        <i class="fas fa-sparkles text-blue-600 text-2xl group-hover:text-white transition-colors"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-slate-800">Cosmetic Dentistry</h3>
                    <p class="text-slate-600 mb-4">Teeth whitening, veneers, and bonding to give you a picture-perfect smile.</p>
                    <a href="#" class="text-blue-600 font-semibold text-sm flex items-center group-hover:translate-x-2 transition-transform">Learn more <i class="fas fa-arrow-right ml-2"></i></a>
                </div>
                
                <!-- Service 2 -->
                <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:-translate-y-1">
                    <div class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                        <i class="fas fa-align-center text-blue-600 text-2xl group-hover:text-white transition-colors"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-slate-800">Invisalign®</h3>
                    <p class="text-slate-600 mb-4">Straighten your teeth discreetly without the need for traditional metal braces.</p>
                    <a href="#" class="text-blue-600 font-semibold text-sm flex items-center group-hover:translate-x-2 transition-transform">Learn more <i class="fas fa-arrow-right ml-2"></i></a>
                </div>
                
                <!-- Service 3 -->
                <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:-translate-y-1">
                    <div class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                        <i class="fas fa-shield-halved text-blue-600 text-2xl group-hover:text-white transition-colors"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-slate-800">Preventative Care</h3>
                    <p class="text-slate-600 mb-4">Regular cleanings and exams to keep your oral health in peak condition.</p>
                    <a href="#" class="text-blue-600 font-semibold text-sm flex items-center group-hover:translate-x-2 transition-transform">Learn more <i class="fas fa-arrow-right ml-2"></i></a>
                </div>
                
                <!-- Service 4 -->
                <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:-translate-y-1">
                    <div class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                        <i class="fas fa-tooth text-blue-600 text-2xl group-hover:text-white transition-colors"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-slate-800">Dental Implants</h3>
                    <p class="text-slate-600 mb-4">Permanent tooth replacement solutions that look and feel completely natural.</p>
                    <a href="#" class="text-blue-600 font-semibold text-sm flex items-center group-hover:translate-x-2 transition-transform">Learn more <i class="fas fa-arrow-right ml-2"></i></a>
                </div>
                
                <!-- Service 5 -->
                <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:-translate-y-1">
                    <div class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                        <i class="fas fa-heartbeat text-blue-600 text-2xl group-hover:text-white transition-colors"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-slate-800">Emergency Dentistry</h3>
                    <p class="text-slate-600 mb-4">Same-day appointments for toothaches, broken teeth, and dental trauma.</p>
                    <a href="#" class="text-blue-600 font-semibold text-sm flex items-center group-hover:translate-x-2 transition-transform">Learn more <i class="fas fa-arrow-right ml-2"></i></a>
                </div>
                
                <!-- Service 6 -->
                <div class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group hover:-translate-y-1">
                    <div class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                        <i class="fas fa-baby text-blue-600 text-2xl group-hover:text-white transition-colors"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 text-slate-800">Pediatric Dentistry</h3>
                    <p class="text-slate-600 mb-4">Gentle, kid-friendly dental care in a fun, welcoming environment.</p>
                    <a href="#" class="text-blue-600 font-semibold text-sm flex items-center group-hover:translate-x-2 transition-transform">Learn more <i class="fas fa-arrow-right ml-2"></i></a>
                </div>
            </div>
        </div>
    </section>

    <!-- Before/After Gallery -->
    <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <span class="text-blue-600 font-semibold uppercase tracking-wider text-sm">Results</span>
                <h2 class="text-4xl font-bold text-slate-900 mt-2">Transformative Smiles</h2>
                <p class="text-slate-600 mt-4">Real results from real patients. See the BrightSmile difference.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="relative group overflow-hidden rounded-2xl">
                    <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600" class="w-full h-80 object-cover">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                        <div class="text-white">
                            <p class="font-bold text-lg">Teeth Whitening</p>
                            <p class="text-sm opacity-90">Sarah M. - 2 sessions</p>
                        </div>
                    </div>
                </div>
                <div class="relative group overflow-hidden rounded-2xl">
                    <img src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=600" class="w-full h-80 object-cover">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                        <div class="text-white">
                            <p class="font-bold text-lg">Veneers</p>
                            <p class="text-sm opacity-90">Michael R. - Full set</p>
                        </div>
                    </div>
                </div>
                <div class="relative group overflow-hidden rounded-2xl">
                    <img src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600" class="w-full h-80 object-cover">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                        <div class="text-white">
                            <p class="font-bold text-lg">Invisalign</p>
                            <p class="text-sm opacity-90">Jessica T. - 12 months</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Team Section -->
    <section id="team" class="py-20 bg-slate-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <span class="text-blue-600 font-semibold uppercase tracking-wider text-sm">Our Experts</span>
                <h2 class="text-4xl font-bold text-slate-900 mt-2">Meet Our Doctors</h2>
                <p class="text-slate-600 mt-4">World-class dental professionals dedicated to your smile.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 text-center p-8">
                    <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300" class="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-blue-100">
                    <h3 class="text-xl font-bold text-slate-800">Dr. James Wilson</h3>
                    <p class="text-blue-600 font-medium mb-4">Head Dentist & Founder</p>
                    <p class="text-slate-600 text-sm mb-4">Harvard School of Dental Medicine. 20+ years specializing in cosmetic dentistry.</p>
                    <div class="flex justify-center space-x-3">
                        <a href="#" class="text-slate-400 hover:text-blue-600"><i class="fab fa-linkedin"></i></a>
                        <a href="#" class="text-slate-400 hover:text-blue-600"><i class="fab fa-twitter"></i></a>
                    </div>
                </div>
                
                <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 text-center p-8">
                    <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300" class="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-blue-100">
                    <h3 class="text-xl font-bold text-slate-800">Dr. Emily Chen</h3>
                    <p class="text-blue-600 font-medium mb-4">Orthodontist</p>
                    <p class="text-slate-600 text-sm mb-4">Columbia University. Invisalign Diamond Provider. Board-certified orthodontist.</p>
                    <div class="flex justify-center space-x-3">
                        <a href="#" class="text-slate-400 hover:text-blue-600"><i class="fab fa-linkedin"></i></a>
                        <a href="#" class="text-slate-400 hover:text-blue-600"><i class="fab fa-twitter"></i></a>
                    </div>
                </div>
                
                <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 text-center p-8">
                    <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300" class="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-blue-100">
                    <h3 class="text-xl font-bold text-slate-800">Dr. Michael Rodriguez</h3>
                    <p class="text-blue-600 font-medium mb-4">Oral Surgeon</p>
                    <p class="text-slate-600 text-sm mb-4">NYU College of Dentistry. Specializes in dental implants and reconstructive surgery.</p>
                    <div class="flex justify-center space-x-3">
                        <a href="#" class="text-slate-400 hover:text-blue-600"><i class="fab fa-linkedin"></i></a>
                        <a href="#" class="text-slate-400 hover:text-blue-600"><i class="fab fa-twitter"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials -->
    <section id="testimonials" class="py-20 bg-blue-600">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-bold text-white">What Our Patients Say</h2>
                <p class="text-blue-100 mt-4">Join thousands of satisfied smiles.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
                    <div class="flex text-yellow-400 mb-4">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                    </div>
                    <p class="text-white mb-6 italic">"The most comfortable dental experience I've ever had. The staff is incredibly professional and the results exceeded my expectations!"</p>
                    <div class="flex items-center">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100" class="w-12 h-12 rounded-full mr-4">
                        <div>
                            <p class="text-white font-bold">Amanda Foster</p>
                            <p class="text-blue-200 text-sm">Veneers Patient</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
                    <div class="flex text-yellow-400 mb-4">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                    </div>
                    <p class="text-white mb-6 italic">"I used to be terrified of the dentist. BrightSmile changed that completely. They explained everything and made me feel so comfortable."</p>
                    <div class="flex items-center">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100" class="w-12 h-12 rounded-full mr-4">
                        <div>
                            <p class="text-white font-bold">Robert Chen</p>
                            <p class="text-blue-200 text-sm">Invisalign Patient</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
                    <div class="flex text-yellow-400 mb-4">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                    </div>
                    <p class="text-white mb-6 italic">"Best investment I ever made. My new smile has given me so much confidence. Thank you Dr. Wilson and team!"</p>
                    <div class="flex items-center">
                        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100" class="w-12 h-12 rounded-full mr-4">
                        <div>
                            <p class="text-white font-bold">Jennifer Martinez</p>
                            <p class="text-blue-200 text-sm">Smile Makeover</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- FAQ Section -->
    <section id="faq" class="py-20 bg-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <span class="text-blue-600 font-semibold uppercase tracking-wider text-sm">FAQ</span>
                <h2 class="text-4xl font-bold text-slate-900 mt-2">Common Questions</h2>
            </div>
            
            <div class="space-y-4">
                <div class="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer">
                    <h3 class="font-bold text-slate-800 flex justify-between items-center">
                        How often should I visit the dentist?
                        <i class="fas fa-chevron-down text-blue-600"></i>
                    </h3>
                    <p class="text-slate-600 mt-2">We recommend visiting every 6 months for routine cleanings and exams. However, some patients with specific conditions may need more frequent visits.</p>
                </div>
                
                <div class="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer">
                    <h3 class="font-bold text-slate-800 flex justify-between items-center">
                        Do you accept dental insurance?
                        <i class="fas fa-chevron-down text-blue-600"></i>
                    </h3>
                    <p class="text-slate-600 mt-2">Yes! We accept most major dental insurance plans and will help you maximize your benefits. We also offer flexible financing options for uninsured patients.</p>
                </div>
                
                <div class="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer">
                    <h3 class="font-bold text-slate-800 flex justify-between items-center">
                        Is Invisalign better than braces?
                        <i class="fas fa-chevron-down text-blue-600"></i>
                    </h3>
                    <p class="text-slate-600 mt-2">Invisalign offers a nearly invisible way to straighten teeth and is removable for eating and cleaning. During your consultation, we'll determine if it's right for your specific case.</p>
                </div>
                
                <div class="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer">
                    <h3 class="font-bold text-slate-800 flex justify-between items-center">
                        What should I do in a dental emergency?
                        <i class="fas fa-chevron-down text-blue-600"></i>
                    </h3>
                    <p class="text-slate-600 mt-2">Call us immediately at (555) 123-4567. We offer same-day emergency appointments and 24/7 phone support for urgent dental issues.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact/Booking Section -->
    <section id="contact" class="py-20 bg-slate-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
                <div class="lg:w-1/2 p-12 bg-blue-600 text-white relative overflow-hidden">
                    <div class="absolute inset-0 opacity-10">
                        <svg class="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                        </svg>
                    </div>
                    <div class="relative z-10">
                        <h2 class="text-4xl font-bold mb-6">Ready for Your New Smile?</h2>
                        <p class="text-blue-100 mb-8 text-lg">Book your consultation today and take the first step toward the smile you've always dreamed of.</p>
                        
                        <div class="space-y-6">
                            <div class="flex items-center space-x-4">
                                <div class="bg-white/20 p-3 rounded-full">
                                    <i class="fas fa-phone-alt text-xl"></i>
                                </div>
                                <div>
                                    <p class="text-sm text-blue-200">Call Us</p>
                                    <p class="text-xl font-semibold">(555) 123-4567</p>
                                </div>
                            </div>
                            <div class="flex items-center space-x-4">
                                <div class="bg-white/20 p-3 rounded-full">
                                    <i class="fas fa-location-dot text-xl"></i>
                                </div>
                                <div>
                                    <p class="text-sm text-blue-200">Visit Us</p>
                                    <p class="text-xl font-semibold">123 Dental Plaza, Medical District, NY</p>
                                </div>
                            </div>
                            <div class="flex items-center space-x-4">
                                <div class="bg-white/20 p-3 rounded-full">
                                    <i class="fas fa-clock text-xl"></i>
                                </div>
                                <div>
                                    <p class="text-sm text-blue-200">Hours</p>
                                    <p class="text-xl font-semibold">Mon-Fri: 8am-6pm, Sat: 9am-2pm</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="lg:w-1/2 p-12 bg-white">
                    <form class="space-y-4">
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                                <input type="text" class="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="John">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                                <input type="text" class="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Doe">
                            </div>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                            <input type="email" class="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="john@example.com">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                            <input type="tel" class="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="(555) 123-4567">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">Service Interested In</label>
                            <select class="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-600">
                                <option>Select a service...</option>
                                <option>General Checkup & Cleaning</option>
                                <option>Teeth Whitening</option>
                                <option>Invisalign Consultation</option>
                                <option>Veneers</option>
                                <option>Dental Implants</option>
                                <option>Emergency Care</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">Preferred Date</label>
                            <input type="date" class="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                        </div>
                        <button class="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 uppercase tracking-wider">Request Appointment</button>
                        <p class="text-xs text-slate-500 text-center mt-4">By submitting this form, you agree to our privacy policy and terms of service.</p>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- Insurance Partners -->
    <section class="py-12 bg-white border-t border-slate-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p class="text-slate-500 mb-6 text-sm uppercase tracking-wider">We Accept Most Insurance Plans</p>
            <div class="flex flex-wrap justify-center items-center gap-8 opacity-50 grayscale">
                <div class="text-2xl font-bold text-slate-800">Aetna</div>
                <div class="text-2xl font-bold text-slate-800">Cigna</div>
                <div class="text-2xl font-bold text-slate-800">Delta Dental</div>
                <div class="text-2xl font-bold text-slate-800">MetLife</div>
                <div class="text-2xl font-bold text-slate-800">Guardian</div>
                <div class="text-2xl font-bold text-slate-800">Humana</div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-slate-900 text-slate-400 py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                <div>
                    <div class="flex items-center mb-4">
                        <i class="fas fa-tooth text-blue-500 text-2xl mr-2"></i>
                        <span class="text-white text-xl font-bold">BrightSmile Dental</span>
                    </div>
                    <p class="text-sm mb-4">Creating beautiful, healthy smiles with compassion and cutting-edge technology.</p>
                    <div class="flex space-x-4">
                        <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition text-white"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition text-white"><i class="fab fa-instagram"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition text-white"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition text-white"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
                
                <div>
                    <h4 class="text-white font-bold mb-4">Quick Links</h4>
                    <ul class="space-y-2 text-sm">
                        <li><a href="#" class="hover:text-white transition">About Us</a></li>
                        <li><a href="#" class="hover:text-white transition">Our Services</a></li>
                        <li><a href="#" class="hover:text-white transition">Meet the Team</a></li>
                        <li><a href="#" class="hover:text-white transition">Patient Portal</a></li>
                        <li><a href="#" class="hover:text-white transition">Blog</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="text-white font-bold mb-4">Services</h4>
                    <ul class="space-y-2 text-sm">
                        <li><a href="#" class="hover:text-white transition">Cosmetic Dentistry</a></li>
                        <li><a href="#" class="hover:text-white transition">Invisalign</a></li>
                        <li><a href="#" class="hover:text-white transition">Dental Implants</a></li>
                        <li><a href="#" class="hover:text-white transition">Emergency Care</a></li>
                        <li><a href="#" class="hover:text-white transition">Pediatric Dentistry</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="text-white font-bold mb-4">Contact</h4>
                    <ul class="space-y-2 text-sm">
                        <li><i class="fas fa-phone mr-2"></i> (555) 123-4567</li>
                        <li><i class="fas fa-envelope mr-2"></i> hello@brightsmile.com</li>
                        <li><i class="fas fa-map-marker-alt mr-2"></i> 123 Dental Plaza, NY</li>
                    </ul>
                </div>
            </div>
            
            <div class="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                <p>&copy; 2023 BrightSmile Dental Clinic. All rights reserved.</p>
                <div class="flex space-x-6 mt-4 md:mt-0">
                    <a href="#" class="hover:text-white transition">Privacy Policy</a>
                    <a href="#" class="hover:text-white transition">Terms of Service</a>
                    <a href="#" class="hover:text-white transition">Accessibility</a>
                </div>
            </div>
        </div>
    </footer>

</body>
</html>