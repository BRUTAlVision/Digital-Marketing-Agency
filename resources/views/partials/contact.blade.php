@php $topics = ['Website Development', 'Web Design Revamp', 'Event Management', 'Content Writing']; @endphp
<section class="section" id="contact">
    <div class="blob blob--4" aria-hidden="true"></div>
    <div class="container">
        <div class="cta reveal">
            <div class="cta__copy">
                <span class="eyebrow">Let's Talk</span>
                <h2>Ready to build something <span class="grad">worth talking about?</span></h2>
                <p>Tell us what you need. The first strategy call is on us — no pressure, no jargon.</p>
            </div>
            <form class="cta__form" id="contactForm" data-email="hello@cravio.ae">
                <fieldset>
                    <legend>I'm interested in</legend>
                    <div class="chips">
                        @foreach ($topics as $t)
                            <label class="chip"><input type="checkbox" name="topic" value="{{ $t }}"><span>{{ $t }}</span></label>
                        @endforeach
                    </div>
                </fieldset>
                <input type="text" id="cName" placeholder="Your name" autocomplete="name" aria-label="Your name">
                <textarea id="cMsg" rows="3" placeholder="Tell us a little about your project (optional)" aria-label="Project details"></textarea>
                <button type="submit" class="btn btn--primary btn--lg magnetic">Book Free Strategy Call →</button>
                <small>Opens your email app with the details filled in.</small>
            </form>
        </div>
    </div>
</section>
