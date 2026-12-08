@php
    $services = [
        ['01', 'Website Development', 'Fast, secure, custom-built websites and web apps engineered around your business goals.', '--cyan', '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>'],
        ['02', 'Web Design Revamp', 'Tired site? We modernise the look, the UX and the performance without losing your brand.', '--purple', '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h5"/>'],
        ['03', 'Event Management', 'End-to-end planning and delivery for launches, conferences and brand experiences.', '--coral', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>'],
        ['04', 'Content Writing', 'Clear, persuasive copy for websites, blogs and campaigns that sounds like you.', '--amber', '<path d="M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4"/>'],
    ];
@endphp
<section class="section" id="services">
    <div class="container">
        <header class="section__head reveal">
            <span class="eyebrow">What We Do</span>
            <h2>Four services. <span class="grad">One focused team.</span></h2>
            <p>Everything you need to build, refresh and promote your brand online and offline.</p>
        </header>
        <div class="grid grid--4">
            @foreach ($services as [$num, $title, $text, $color, $icon])
                <article class="card spot reveal" style="--d: {{ $loop->index * .08 }}s; --c: var({{ $color }})">
                    <span class="card__num">{{ $num }}</span>
                    <div class="card__icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{!! $icon !!}</svg>
                    </div>
                    <h3>{{ $title }}</h3>
                    <p>{{ $text }}</p>
                    <a href="#contact" class="card__link">Get a quote <span>→</span></a>
                </article>
            @endforeach
        </div>
    </div>
</section>
