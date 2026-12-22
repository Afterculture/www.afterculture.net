<script>
    let header;
    let menuOpen = $state(false);

    const links = [
        { href: '#prologue', label: 'Prologue' },
        { href: '#tenets', label: 'The Tenets' },
        { href: '#addendum', label: 'Addendum' },
    ];

    function navigate(e, href) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - header.offsetHeight,
                behavior: 'smooth',
            });
        }
        menuOpen = false;
    }
</script>

<header bind:this={header} id="header" class="bg-black/80 backdrop-blur-xs sticky top-0 z-50 transition-all duration-300">
    <nav class="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold tracking-wider text-red-500">L/G</h1>
        <div class="hidden md:flex space-x-8">
            {#each links as { href, label }}
                <a {href} onclick={(e) => navigate(e, href)} class="nav-link text-gray-300 hover:text-red-500 transition-colors">{label}</a>
            {/each}
        </div>
        <button id="mobile-menu-button" aria-label="Toggle menu" onclick={() => (menuOpen = !menuOpen)} class="md:hidden text-gray-300 hover:text-red-500 focus:outline-none">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
    </nav>
    <div id="mobile-menu" class="{menuOpen ? '' : 'hidden '}md:hidden px-6 pb-4">
        {#each links as { href, label }}
            <a {href} onclick={(e) => navigate(e, href)} class="block py-2 nav-link text-gray-300 hover:text-red-500 transition-colors">{label}</a>
        {/each}
    </div>
</header>
