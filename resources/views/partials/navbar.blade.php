@php
    $links = ['services' => 'Services', 'why-us' => 'Why Us', 'contact' => 'Contact'];
@endphp
<div class="progress" id="progress" aria-hidden="true"></div>
<header class="nav" id="nav">
    <div class="nav__scrim" aria-hidden="true"></div>
    <div class="container nav__inner">
        <a href="{{ route('home') }}" class="logo" aria-label="Cravio home">Cravio<span>.</span></a>
        <nav class="nav__links" id="navLinks" aria-label="Primary">
            <a href="{{ route('home') }}" @class(['is-active' => request()->routeIs('home')])>Home</a>
            @foreach ($links as $route => $label)
                <a href="{{ route($route) }}" @class(['is-active' => request()->routeIs($route)])>{{ $label }}</a>
            @endforeach
            <div class="nav__mobile-foot">
                <a href="{{ route('contact') }}" class="btn btn--primary btn--lg">Book Free Strategy Call →</a>
                <a href="mailto:{{ config('site.email') }}" class="nav__mail">{{ config('site.email') }}</a>
            </div>
        </nav>
        <a href="{{ route('contact') }}" class="btn btn--primary btn--sm nav__cta magnetic">Let's Talk</a>
        <button class="burger" id="burger" aria-label="Open menu" data-open-label="Open menu" data-close-label="Close menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span></button>
    </div>
</header>
