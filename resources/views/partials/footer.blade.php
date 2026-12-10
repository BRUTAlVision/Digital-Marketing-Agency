<footer class="footer">
    <div class="container footer__inner">
        <div>
            <a href="{{ route('home') }}" class="logo">Cravio<span>.</span></a>
            <p class="footer__tag">We Create. We Cravio.</p>
        </div>
        <nav class="footer__links" aria-label="Footer">
            <a href="{{ route('home') }}">Home</a>
            <a href="{{ route('services') }}">Services</a>
            <a href="{{ route('why-us') }}">Why Us</a>
            <a href="{{ route('contact') }}">Contact</a>
        </nav>
    </div>
    <div class="footer__word" data-word3d aria-hidden="true">CRAVIO</div>
    <div class="container footer__bottom">© {{ date('Y') }} Cravio. Based in the UAE · Working worldwide.</div>
</footer>
<button class="to-top" id="toTop" aria-label="Back to top">↑</button>
