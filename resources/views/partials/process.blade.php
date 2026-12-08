@php
    $steps = [
        ['Discovery', 'We listen first — your goals, audience and constraints.', '--cyan'],
        ['Strategy', 'A clear plan, scope and timeline before any work begins.', '--purple'],
        ['Build', 'Design and development in the open, with regular check-ins.', '--coral'],
        ['Launch', 'We ship, test and hand over — and stay close afterwards.', '--amber'],
    ];
@endphp
<section class="section section--alt" id="process">
    <div class="container">
        <header class="section__head section__head--center reveal">
            <span class="eyebrow">How We Work</span>
            <h2>From first call to <span class="grad">launch day.</span></h2>
        </header>
        <ol class="steps" id="steps">
            <span class="steps__line" aria-hidden="true"><span id="stepsFill"></span></span>
            @foreach ($steps as [$title, $text, $color])
                <li class="step spot reveal" style="--d: {{ $loop->index * .12 }}s; --c: var({{ $color }})">
                    <span class="step__num">{{ $loop->iteration }}</span>
                    <h3>{{ $title }}</h3>
                    <p>{{ $text }}</p>
                </li>
            @endforeach
        </ol>
    </div>
</section>
