<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Cravio — Digital Agency in the UAE, Working Worldwide')</title>
    <meta name="description" content="@yield('description', 'Cravio is a UAE-based digital agency offering website development, web design revamps, event management and content writing to clients worldwide.')">
    <meta name="theme-color" content="#080808">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
    <script>document.documentElement.classList.add('js')</script>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <div class="cursor-glow" id="cursorGlow" aria-hidden="true"></div>
    <a href="#main" class="skip">Skip to content</a>
    @include('partials.navbar')
    <main id="main">
        @yield('content')
    </main>
    @include('partials.footer')
    @unless (request()->routeIs('contact'))
        <a href="{{ route('contact') }}" class="sticky-cta" id="stickyCta">Book Free Strategy Call →</a>
    @endunless
</body>
</html>
