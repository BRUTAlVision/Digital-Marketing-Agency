@extends('layouts.app')
@section('title', 'Why Us — Cravio')
@section('description', 'Why work with Cravio: honest, focused and UAE-based, with real digital marketing experience.')

@section('content')
    @include('partials.page-hero', [
        'eyebrow' => 'Why Cravio',
        'title' => 'Honest about <span class="grad">who we are.</span>',
        'text' => 'We are a new name with real experience behind us. Here is what you can expect from working with Cravio.',
    ])

    <section class="section section--cream">
        <div class="container reasons">
            @foreach (config('site.points') as $p)
                <article class="reason reveal">
                    <span class="reason__num">0{{ $loop->iteration }}</span>
                    <div>
                        <h2>{{ $p['title'] }}</h2>
                        <p class="reason__short"><span class="reason__dot" aria-hidden="true"></span>{{ $p['short'] }}</p>
                        <p>{{ $p['long'] }}</p>
                    </div>
                </article>
            @endforeach
        </div>
    </section>

    <section class="section section--ink">
        <div class="container globe">
            <div class="globe__copy reveal">
                <span class="eyebrow">Where we are</span>
                <h2>Based in the UAE. <span class="grad">Working worldwide.</span></h2>
                <p>We operate from the UAE and work with clients anywhere. Calls, updates and files are all handled remotely, so distance is never the problem.</p>
                <a href="{{ route('contact') }}" class="btn btn--primary">Book a free call <span class="arrow">→</span></a>
            </div>
            <div class="globe__3d" data-globe3d aria-hidden="true"></div>
        </div>
    </section>

    <section class="section section--white">
        <div class="container">
            <header class="section__head section__head--center reveal">
                <span class="eyebrow">How We Work</span>
                <h2>Three things we <span class="grad">stand by.</span></h2>
            </header>
            <div class="grid grid--3">
                @foreach (config('site.values') as [$title, $text])
                    <div class="card spot reveal" style="--d: {{ $loop->index * .1 }}s">
                        <h3>{{ $title }}</h3>
                        <p>{{ $text }}</p>
                    </div>
                @endforeach
            </div>
        </div>
    </section>

    @include('partials.contact')
@endsection
