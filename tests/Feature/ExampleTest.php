<?php

namespace Tests\Feature;

use Tests\TestCase;

class ExampleTest extends TestCase
{
    public function test_home_page_renders(): void
    {
        $this->get('/')->assertOk()->assertSee('We Cravio.')->assertSee('Book Free Strategy Call');
    }

    public function test_services_page_lists_all_services(): void
    {
        $this->get('/services')->assertOk()
            ->assertSee('Website Development')->assertSee('Web Design Revamp')
            ->assertSee('Event Management')->assertSee('Content Writing');
    }

    public function test_why_us_page_has_honest_points(): void
    {
        $this->get('/why-us')->assertOk()->assertSee('3+ Years in Digital Marketing')->assertSee('4 Core Services');
    }

    public function test_contact_page_has_form(): void
    {
        $this->get('/contact')->assertOk()->assertSee('contactForm', false);
    }
}
