# Hero room alignment

## Light finish plaster revision

Current hero BEFORE asset: `src/assets/room-empty-plaster.jpg`. Previous aligned version retained.

Use case: precise-object-edit. Edit target: supplied empty apartment photo. Change ONLY the wall surface material and lightness. Replace the rough patchy dark grey plaster on left wall, right wall, rear wall surrounding the window and window reveals with smooth, clean, freshly finish-plastered very light warm off-white / pale ivory gypsum plaster, not painted, no decorative coating. Delicate matte fine plaster texture, uniform clean trowelled surface, no rough concrete blotches or stains. Walls should be visibly much lighter and brighter, like clean white finishing plaster ready for paint. Preserve EXACTLY every room boundary, camera angle, framing, perspective, window position, window mullions, skyline, floor, ceiling, lighting direction and shadow geometry. Keep bare concrete floor and ceiling as in input. No furniture, no added lamps, no new openings. No crop, no zoom, no rotation, no text, no watermark. Same aspect ratio 10:7. This is a material-only edit; preserve architecture pixel-aligned as closely as possible.


The BEFORE asset is an imagegen edit of the existing AFTER image `src/assets/room-lit.jpg`. New asset: `src/assets/room-empty-aligned.jpg`. The original `room-empty.jpg` is retained but no longer used by the hero.

The hero uses a fixed camera composition and an opacity-only crossfade. Removed the mouse-hover perspective rotation and zoom, and removed brightness interpolation.

## Built-in imagegen prompt

Use case: precise-object-edit. EDIT TARGET: the supplied finished living-room photograph. Generate the EXACT SAME ROOM seen by the EXACT SAME FIXED CAMERA, but empty and before renovation. This is the BEFORE image for a precise architectural before/after crossfade: matching geometry matters above all else. Keep reference framing, aspect ratio 10:7, camera position and orientation, focal length, vanishing point, horizon and perspective EXACTLY unchanged. Preserve pixel locations of every wall/ceiling/floor junction and the rear window outer frame and mullions. Keep the rear floor-to-ceiling panoramic glass window in EXACTLY the same position and size, keep the identical skyline outside. Remove ALL sofas, chairs, tables, ottoman, carpet, plants, pictures, television, smart-home panel, accessories, curtains, decorative wall cladding, hanging lighting and track lighting. Replace finish materials with raw grey plaster walls and bare grey concrete floor and ceiling. The coffered ceiling STRUCTURE and its main edges must remain in their original positions with bare plaster and channels, LEDs unlit. Behind removed furniture reconstruct the same surfaces without moving the room boundaries. Room must look like this exact apartment at the end of structural construction awaiting fit-out. Soft ambient evening window light makes shell visible, no warm installed lighting. Do not zoom, rotate, recrop, change lens, move window, create doorways, add openings or change any room proportions. Return ONLY the clean BEFORE photo, no side-by-side comparison, no labels, no text, no border, no watermark. Preserve the reference source composition rather than inventing a different room.

