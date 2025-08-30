<script>
    import { fly, slide } from "svelte/transition";
    import { enhance } from "$app/forms";
    import { json } from '@sveltejs/kit';

    let { data } = $props();

    let prompt = $state('');
    //let response = $state('');
    let currentResponse = $state('');
    let showHistory = $state(false);


    function handleSubmit() {
        return async ({ result }) => {
            if (result.data.success) {
                currentResponse = result.data.response;
                data.chatHistory = [...data.chatHistory, { prompt, response: currentResponse }];
                prompt = '';
            }
        };
    }
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<form 
    class="inputForm" 
    method="POST" 
    action="?/create" 
    use:enhance={handleSubmit}>
    <input type="text" name="prompt" bind:value={prompt}/>
    <button type="submit">Send</button>
</form>

<button class="historyButton" onclick={() => showHistory=!showHistory}>{showHistory? "See last response" : "See chat history"}</button>

{#if showHistory}
    <div class="response">
        {#each data.chatHistory as chat}
        <div class="m-3">
            <p><strong>Prompt:</strong> {chat.prompt}</p>
            <p><strong>Response:</strong> {chat.response}</p>
        </div>
        {/each}
    </div>
{/if}


{#if !showHistory && data.chatHistory.length > 0}
<div in:fly={{ y:20 }} out:slide class="response">
    <p><strong>Prompt:</strong></p>
    <p>{data.chatHistory[data.chatHistory.length-1].prompt}</p>
    <p><strong>ChatGPT:</strong></p>
    <p>{data.chatHistory[data.chatHistory.length-1].response}</p>
</div>
{/if}

<style>
    .inputForm {
        justify-self: center;
        margin-top: 2rem;
    }

    .inputForm input {
        border: 1px solid black;
        border-radius: 1rem;
        padding: 1px 1rem 1px 1rem;
    }

    .inputForm button {
        background-color: black;
        color: white;
        border-radius: 1rem;
        padding: 1px 1rem 1px 1rem;
    }

    .response {
        justify-self: center;
        margin: 2.5rem;
        width: 75%;
    }

    .historyButton {
        background-color: black;
        color: white;
        padding: 5px;
        margin-left: 2rem;
        margin-top: 2rem;
    }

</style>