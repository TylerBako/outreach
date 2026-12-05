import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip"
import { useState } from "react"
import { authenticatedFetch } from "../lib/api"
import { useNavigate } from "react-router-dom"

export default function ProfileCreationPage() {
    const [bio, setBio] = useState("")
    const [selectedCommunities, setSelectedCommunities] = useState<string[]>([])
    const [username, setUsername] = useState("")
    const [avatarKey, setAvatarKey] = useState("")
    const [submitError, setSubmitError] = useState("")
    const navigate = useNavigate()


    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setSubmitError("")
    
    const profileData = {
        username,
        bio,
        avatarKey,
        communityKeys: selectedCommunities,
    }

    try {
        const response = await authenticatedFetch("/profile", {
            method: "POST",
            body: JSON.stringify(profileData),
        })

        const data = await response.json()

        if(!response.ok) {
            throw new Error(data.error || "Failed to create profile")
        }

        navigate("/feed")
    }
    catch (error) {
       setSubmitError(
        error instanceof Error
        ? error.message : "Failed to create profile"
       )
    }

    }


    const communities = [
        { key: "depression", label: "Depression"},
        { key: "bpd", label: "BPD"},
        { key: "bipolar", label: "Bipolar" },
        { key: "anxiety", label: "Anxiety" },
        { key: "ptsd", label: "PTSD" },
        { key: "grief-loss", label: "Grief & Loss" },
        { key: "ocd", label: "OCD" },
        { key: "adhd", label: "ADHD" },
        { key: "eating-recovery", label: "Eating Recovery" },
        { key: "burnout", label: "Burnout" },
        { key: "loneliness", label: "Loneliness" },
        { key: "addiction-recovery", label: "Addiction Recovery"}
        ]


        function handleCommunityChange(event: React.ChangeEvent<HTMLInputElement>) {
            const {value, checked } = event.target
            setSelectedCommunities((currentCommunities) => {
                if (checked) {
                    return [...currentCommunities, value]
                }

                return currentCommunities.filter(
                    (communityKey) => communityKey !== value
                )
            })
        }

    return(
        <main className="min-h-screen bg-[#f6efe4] px-4 py-10 text-[#302a26] md:px-6">
            <section className="mx-auto w-full max-w-2xl rounded-[28px] border border-[#eee3d5] bg-white p-6 shadow-[0_20px_60px_rgba(43,38,34,0.10)] md:p-10">
                <header className="mb-8">
                    <h1 className="m-0 !text-3xl font-extrabold">Create your profile</h1>
            
            
            <p className="mt-2 text-sm text-[#9a8d82]">Let&apos;s set up your profile. It only takes a minute, and you can change any of it later.</p>
                </header>
            

            <TooltipProvider>
            <form className="space-y-6" onSubmit={handleSubmit}>
                <fieldset className="space-y-3 text-left">
                    <legend className = "font-bold">Your avatar</legend>
                    <p className="text-sm text-[#a29589]">Pick a shape that feels like you</p>

                    <div className="flex flex-wrap items-center gap-4">
                    <div>
                        <input id="avatar-willow"
                        className="peer sr-only"
                        type="radio"
                        name="avatar"
                        value="willow"
                        aria-label="Willow avatar"
                        checked={avatarKey === "willow"}
                        onChange={(event) => setAvatarKey(event.target.value)}
                        required />

                        <label htmlFor="avatar-willow"
                        className="block cursor-pointer rounded-full transition peer-checked:ring-2 peer-checked:ring-[#f29057] peer-checked:ring-offset-2 peer-focus-visible:ring-2 peer-focus-visible:ring-[#f29057]">

                            <img
                            src="https://api.dicebear.com/10.x/line-face/svg?seed=Willow"
                            alt=""
                            className="size-16 rounded-full"/>
                        </label>
                    </div>

                    <div>
                        <input
                        id="avatar-river"
                        className="peer sr-only"
                        type="radio"
                        name="avatar"
                        value="river"
                        aria-label="River avatar"
                        checked ={avatarKey === "river"}
                        onChange={(event) => setAvatarKey(event.target.value)}
                        />
                        <label
                        htmlFor="avatar-river"
                        className="block cursor-pointer rounded-full transition peer-checked:ring-2 peer-checked:ring-[#f29057] peer-checked:ring-offset-2 peer-focus-visible:ring-2 peer-focus-visible:ring-[#f29057]"
                        >
                            <img
                            src="https://api.dicebear.com/10.x/line-face/svg?seed=River"
                            alt=""
                            className="size-16 rounded-full"
                            />
                        </label>
                    </div>

                    <div>
                        <input
                        id="avatar-ember"
                        className="peer sr-only"
                        type="radio"
                        name="avatar"
                        value="ember"
                        aria-label="Ember avatar"
                        checked={avatarKey === "ember"}
                        onChange={(event) => setAvatarKey(event.target.value)}
                        />

                        <label
                        htmlFor="avatar-ember"
                        className="block cursor-pointer rounded-full transition peer-checked:ring-2 peer-checked:ring-[#f29057] peer-checked:ring-offset-2 peer-focus-visible:ring-2 peer-focus-visible:ring-[#f29057]"
                        >
                            <img
                            src="https://api.dicebear.com/10.x/line-face/svg?seed=Ember"
                            alt=""
                            className="size-16 rounded-full"
                            />
                        </label>
                    </div>

                    <div>
                        <input
                        id="avatar-nova"
                        className="peer sr-only"
                        type="radio"
                        name="avatar"
                        value="nova"
                        aria-label="Nova avatar"
                        checked={avatarKey === "nova"}
                        onChange={(event) => setAvatarKey(event.target.value)}
                        />

                        <label
                        htmlFor="avatar-nova"
                        className="block cursor-pointer rounded-full transition peer-checked:ring-2 peer-checked:ring-[#f29057] peer-checked:ring-offset-2 peer-focus-visible:ring-2 peer-focus-visible:ring-[#f29057]"
                        >
                            <img
                            src="https://api.dicebear.com/10.x/line-face/svg?seed=Nova"
                            alt=""
                            className="size-16 rounded-full"
                            />
                        </label>
                    </div>
                    </div>
                </fieldset>
                <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    <label htmlFor="username" className="font-semibold">
                        Username
                    </label>

                    <Tooltip>
                        <TooltipTrigger
                            type="button"
                            aria-label="Show username requirements"
                            className="flex size-6 items-center justify-center rounded-full border border-[#f29057] bg-[#fff3eb] p-0 text-sm font-bold text-[#d96f35] transition-colors hover:bg-[#f29057] hover:text-white"
                            >
                                ?
                        </TooltipTrigger>

                        <TooltipContent className="bg-[#302a26] !text-white shadow-lg">
                            Your username appears on posts and comments, use lowercase letters, numbers and underscores only.
                        </TooltipContent>
                    </Tooltip>
                </div>

                    <input id="username"
                    name="username"
                    type="text"
                    placeholder="@quietwillow"
                    className="w-full rounded-xl border border-[#e7ddd1] bg-[#f6efe4] px-4 py-3 outline-none transition focus:border-[#f29057] focus:ring-2 focus:ring-[#f29057]/20"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    minLength={3}
                    maxLength={20}
                    pattern="[a-z0-9_]+"
                    title="Use 3-20 lowercase letters, numbers or underscores"
                    required
                    />

                    <p className="text-left text-sm text-[#9a8d82]">3-20 characters</p>
                    </div>
                <div>
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                    <label htmlFor="bio" className="font-semibold">Short bio<span className="font-normal text-gray-500"> optional</span></label>

                    <span className="text-sm text-gray-500">{bio.length}/160</span>
                    </div>

                    <textarea id="bio"
                    name="bio"
                    maxLength={160}
                    value={bio}
                    onChange={(event) => setBio(event.target.value)}
                    rows={4}
                    placeholder="A little about you, only if you'd like to share."
                    className="w-full resize-none rounded-xl border border-[#e7ddd1] bg-[#f6efe4] px-4 py-3 outline-none transition focus:border-[#f29057] focus:ring-2 focus:ring-[#f29057]/20"
                    ></textarea>
                </div>
                </div>
                <div className="text-left">
                    <p className="font-bold">Communities to join</p>
                    <p className="mt-1 text-sm text-[#a29589]">Choose any that feel relevant. You can change these anytime</p>
                </div>

                <div className="flex flex-wrap items-center justify-start gap-2.5">
                    {communities.map((community) => (
                    <div key={community.key}>
                        <input
                        id={`community-${community.key}`}
                        type="checkbox"
                        value={community.key}
                        name="communities"
                        className="peer sr-only"
                        checked={selectedCommunities.includes(community.key)}
                        onChange={handleCommunityChange} />

                        <label
                        htmlFor={`community-${community.key}`}
                        className="inline-block cursor-pointer rounded-full border border-[#eadbca] bg-white px-4 py-2 text-sm font-semibold text-[#4f4741] transition-colors hover:border-[#f29057] hover:bg-[#fff7f1] peer-checked:border-[#f29057] peer-checked:bg-[#f29057] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#f29057] peer-focus-visible:ring-offset-2">
                        {community.label}
                        </label>
                        </div>
                    ))}
                </div>

                <aside className="flex items-start gap-3 rounded-2xl border border-[#f5c9ad] bg-[#fff0e7] p-4 text-sm text-[#6d5548]">
                    <span aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f29057] font-bold text-white">i</span>

                    <p>Your username, avatar and bio make up your public profile. Your email is kept private.</p>
                </aside>

                {submitError && (
                    <p role="alert"
                    className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                        {submitError}
                    </p>
                )}
                    <button type="submit"
                    className="w-full rounded-xl bg-[#f29057] px-4 py-3 font-semibold text-white hover:bg-[#df7c45]">Join the community</button>
                

                </form>
            </TooltipProvider>
            </section>
        </main>
    )
}