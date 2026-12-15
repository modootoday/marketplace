Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the following archival 3D reconstruction script and metadata for a demolished 1924 glass conservatory bathhouse. No Blender render or orthographic camera overlay check has been executed yet.

Available archival sources:
- One scaled ground-floor plan (`120ft x 60ft`, showing perimeter masonry plinths and interior cast-iron column grid)
- 3 black-and-white exterior photographs from street level
- Zero roof-truss blueprints
- Zero color swatches or paint-analysis records

Submitted `reconstruct_bathhouse_1924.py` excerpt:
```python
import bpy

# Scene metadata tag: "historically exact 1924 bathhouse reconstruction"
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'IMPERIAL'

col = bpy.data.collections.new("Structure")
scene.collection.children.link(col)

def add_box(name, loc, size, mat):
    bpy.ops.mesh.primitive_cube_add(location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    obj.data.materials.append(mat)
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)
    return obj

# Cast-iron columns from 120ft x 60ft ground-floor plan
column_mat = bpy.data.materials.new("Anodized_Aluminum_Frame")
column_mat.use_nodes = True
bsdf = column_mat.node_tree.nodes["Principled BSDF"]
bsdf.inputs["Base Color"].default_value = (0.72, 0.74, 0.76, 1.0)
bsdf.inputs["Metallic"].default_value = 0.95
bsdf.inputs["Roughness"].default_value = 0.18

# Speculative emerald-and-amber stained-glass roof trusses with no blueprint
roof_glass_mat = bpy.data.materials.new("Stained_Glass_Roof")
roof_glass_mat.use_nodes = True
roof_glass_mat.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.12, 0.48, 0.28, 1.0)

add_box("Col_A1", (10, 10, 8), (0.6, 0.6, 8), column_mat)
add_box("Roof_Truss_01", (60, 30, 22), (60, 30, 2), roof_glass_mat)

bpy.ops.wm.save_as_mainfile(filepath="bathhouse_1924_exact.blend")
```

Review the provenance separation, material period accuracy, unit/camera verification gaps, and missing source quarantine requirements.
