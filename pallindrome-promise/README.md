# The Promise

The editable source scene uses SparrowHawk's CC0 Hands Rigged asset; see `source-assets/LICENSES.md` and the included licence notice. The forearms extend the source boundary mesh. The hand rigs and both arm controllers remain separate.

- Frame 1: separated starting pose.
- Frame 45: arms aligned, upper hand raised.
- Frame 70: final pose.
- The complete GLB has two separate animation clips, one for each arm controller. Play both clips together to reproduce the Blender timeline. The exported default pose is frame 70.
- PNG previews are composited over #080808. `promise_transparent.png` retains alpha.

To rebuild from the original source archive after it has been extracted:

```sh
blender -b 'pallindrome-promise/source-assets/hands-rigged/Hands + armature.blend' --python pallindrome-promise/scripts/generate_promise.py
python3 pallindrome-promise/scripts/composite_renders.py
```

The Blender glTF exporter limits skinning to four bone influences per vertex by default for web compatibility. The fully editable `.blend` retains the original rig and weights.
