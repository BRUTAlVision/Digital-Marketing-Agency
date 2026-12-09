@extends('layouts.app')
@section('title', 'Why Us — Cravio')
@section('description', 'Why work with Cravio: honest, focused and UAE-based, with real digital marketing experience.')

@section('content')
    @include('partials.page-hero', [
        'eyebrow' => 'Why Cravio',
        'title' => 'Honest about <span class="grad">who we are.</span>',
        'text' => 'We are a new name with real experience behind us. Here is what you can expect from working with Cravio.',
    ])

    <section class="section section--amber">
        <div class="container reasons">
            @foreach (config('site.points') as $p)
                <article class="reason reveal" style="--c: var({{ $p['color'] }})">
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

    <section class="section section--white">
        <div class="container">
            <header class="section__head section__head--center reveal">
                <span class="eyebrow">How We Work</span>
                <h2>Three things we <span class="grad">stand by.</span></h2>
            </header>
            <div class="grid grid--3">
                @foreach (config('site.values') as [$title, $text])
                    <div class="card spot reveal" style="--d: {{ $loop->index * .1 }}s; --c: var({{ ['--cyan', '--purple', '--coral'][$loop->index] }}); --fill: {{ ['#22d3ee', '#b79dff', '#ff7a6b'][$loop->index] }}">
                        <h3>{{ $title }}</h3>
                        <p>{{ $text }}</p>
                    </div>
                @endforeach
            </div>
        </div>
    </section>

    @include('partials.contact')
@endsection
