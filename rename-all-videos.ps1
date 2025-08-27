# Rename all remaining videos
$videos = @(
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_10cb434b-8383-4441-a5bc-1a846c61228c_0.mp4"; new="video13.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_10cb434b-8383-4441-a5bc-1a846c61228c_1.mp4"; new="video14.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_10cb434b-8383-4441-a5bc-1a846c61228c_2.mp4"; new="video15.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_10cb434b-8383-4441-a5bc-1a846c61228c_3.mp4"; new="video16.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20be854b-0711-481b-a002-df46df507926_0.mp4"; new="video17.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20be854b-0711-481b-a002-df46df507926_1.mp4"; new="video18.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20be854b-0711-481b-a002-df46df507926_2.mp4"; new="video19.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20be854b-0711-481b-a002-df46df507926_3.mp4"; new="video20.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20ef708e-0fd3-4223-9827-7fa4f538c96a_0.mp4"; new="video21.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20ef708e-0fd3-4223-9827-7fa4f538c96a_1.mp4"; new="video22.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20ef708e-0fd3-4223-9827-7fa4f538c96a_2.mp4"; new="video23.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20ef708e-0fd3-4223-9827-7fa4f538c96a_3.mp4"; new="video24.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20fb3b6a-d56e-4e63-b589-21dcd72813f3_0.mp4"; new="video25.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20fb3b6a-d56e-4e63-b589-21dcd72813f3_1.mp4"; new="video26.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20fb3b6a-d56e-4e63-b589-21dcd72813f3_2.mp4"; new="video27.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_20fb3b6a-d56e-4e63-b589-21dcd72813f3_3.mp4"; new="video28.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_65d1869e-4882-479b-8e5e-ffc483cd946e_0.mp4"; new="video29.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_65d1869e-4882-479b-8e5e-ffc483cd946e_1.mp4"; new="video30.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_65d1869e-4882-479b-8e5e-ffc483cd946e_2.mp4"; new="video31.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_65d1869e-4882-479b-8e5e-ffc483cd946e_3.mp4"; new="video32.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_92ac2183-1908-45d9-ae9d-75e644f46564_0.mp4"; new="video33.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_92ac2183-1908-45d9-ae9d-75e644f46564_1.mp4"; new="video34.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_92ac2183-1908-45d9-ae9d-75e644f46564_2.mp4"; new="video35.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_92ac2183-1908-45d9-ae9d-75e644f46564_3.mp4"; new="video36.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_563b6a62-61c5-49be-af59-6451bb06bdde_0.mp4"; new="video37.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_563b6a62-61c5-49be-af59-6451bb06bdde_1.mp4"; new="video38.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_563b6a62-61c5-49be-af59-6451bb06bdde_2.mp4"; new="video39.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_563b6a62-61c5-49be-af59-6451bb06bdde_3.mp4"; new="video40.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_abd7cd64-041d-4a0a-9a43-9df258c8aad8_0.mp4"; new="video41.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_abd7cd64-041d-4a0a-9a43-9df258c8aad8_1.mp4"; new="video42.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_abd7cd64-041d-4a0a-9a43-9df258c8aad8_2.mp4"; new="video43.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_abd7cd64-041d-4a0a-9a43-9df258c8aad8_3.mp4"; new="video44.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_ca8d7684-5e1d-4c3c-a2d1-b79420551874_0.mp4"; new="video45.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_ca8d7684-5e1d-4c3c-a2d1-b79420551874_1.mp4"; new="video46.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_ca8d7684-5e1d-4c3c-a2d1-b79420551874_2.mp4"; new="video47.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_ca8d7684-5e1d-4c3c-a2d1-b79420551874_3.mp4"; new="video48.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_d003ab16-4d90-44b3-972d-5dea39065a36_0.mp4"; new="video49.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_d003ab16-4d90-44b3-972d-5dea39065a36_1.mp4"; new="video50.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_d003ab16-4d90-44b3-972d-5dea39065a36_2.mp4"; new="video51.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_d003ab16-4d90-44b3-972d-5dea39065a36_3.mp4"; new="video52.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_f2aab853-fe98-4b8e-b7ba-3f2d6f4f6aab_0.mp4"; new="video53.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_f2aab853-fe98-4b8e-b7ba-3f2d6f4f6aab_1.mp4"; new="video54.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_f2aab853-fe98-4b8e-b7ba-3f2d6f4f6aab_2.mp4"; new="video55.mp4"},
    @{old="theforcexyz_circular_drone_dolly_in_--video_1_--aspect_9151_f2aab853-fe98-4b8e-b7ba-3f2d6f4f6aab_3.mp4"; new="video56.mp4"}
)

foreach ($video in $videos) {
    $oldPath = "public\videos\" + $video.old
    if (Test-Path $oldPath) {
        Rename-Item -Path $oldPath -NewName $video.new
        Write-Host "Renamed $($video.old) to $($video.new)"
    }
}

Write-Host "`nAll videos renamed successfully! Total: 56 videos"