<form class="cta__form" id="contactForm" data-email="{{ config('site.email') }}">
    <fieldset>
        <legend>I'm interested in</legend>
        <div class="chips">
            @foreach (config('site.services') as $s)
                <label class="chip"><input type="checkbox" name="topic" value="{{ $s['title'] }}"><span>{{ $s['title'] }}</span></label>
            @endforeach
        </div>
    </fieldset>
    <input type="text" id="cName" placeholder="Your name" autocomplete="name" aria-label="Your name">
    <textarea id="cMsg" rows="4" placeholder="Tell us a little about your project (optional)" aria-label="Project details"></textarea>
    <button type="submit" class="btn btn--primary btn--lg magnetic">Book Free Strategy Call →</button>
    <small>Opens your email app with the details filled in.</small>
</form>
