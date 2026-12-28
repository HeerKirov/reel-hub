"use client"

import { memo, useCallback, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Link } from "@chakra-ui/react"
import { RiFlightTakeoffLine } from "react-icons/ri"
import { nextEpisode } from "@/services/record-progress"
import { handleActionResult } from "@/helpers/action"

export const SubscriptionAnimeRowNextButton = memo(function SubscriptionAnimeRowNextButton({ projectId, watched }: { projectId: string, watched: number }) {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [isPending, startTransition] = useTransition()
    const isBusy = isLoading || isPending

    const nextClick = useCallback(async () => {
        if(isBusy) return
        setIsLoading(true)
        const result = handleActionResult(await nextEpisode(projectId))
        setIsLoading(false)
        if(result.ok) startTransition(() => router.refresh())
    }, [router, projectId, isBusy])

    return (
        <Link fontSize="sm" color="fg.muted" fontWeight="bold" onClick={nextClick} aria-disabled={isBusy} opacity={isBusy ? 0.6 : 1}>
            <RiFlightTakeoffLine />
            NEXT 第 {watched + 1} 话
        </Link>
    )
})
