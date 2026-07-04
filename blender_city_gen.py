import bpy  # type: ignore
import random
import math

def create_tunisian_building(x, y):
    """
    Procedurally generates a Tunisian-style building (Medina or modern residential).
    """
    # 1. Randomize building parameters
    num_floors = random.randint(1, 4)
    width = random.uniform(4.0, 7.0)
    depth = random.uniform(5.0, 8.0)
    floor_height = 3.0
    
    building_height = num_floors * floor_height
    
    # 2. Create the main building block (white walls)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, building_height / 2))
    building = bpy.context.active_object
    building.scale = (width, depth, building_height)
    building.name = f"Building_{x}_{y}"
    
    # Add White Wall Material
    mat_wall = bpy.data.materials.new(name="WhiteWall")
    mat_wall.use_nodes = True
    mat_wall.node_tree.nodes["Principled BSDF"].inputs[0].default_value = (0.9, 0.9, 0.85, 1) # Off-white/cream
    mat_wall.node_tree.nodes["Principled BSDF"].inputs[9].default_value = 0.8 # High roughness
    building.data.materials.append(mat_wall)
    
    # 3. Create the iconic Blue Door
    door_width = 1.2
    door_height = 2.2
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x + (width/2), y, door_height / 2))
    door = bpy.context.active_object
    door.scale = (0.1, door_width, door_height) # Thin on X axis, flush with wall
    door.name = f"Door_{x}_{y}"
    
    # Add Sidi Bou Said Blue Material
    mat_blue = bpy.data.materials.new(name="TunisianBlue")
    mat_blue.use_nodes = True
    mat_blue.node_tree.nodes["Principled BSDF"].inputs[0].default_value = (0.0, 0.3, 0.8, 1) # Deep blue
    door.data.materials.append(mat_blue)
    
    # Parent door to building
    door.parent = building
    
    # 4. Generate Windows with Grills (Zlabia patterns)
    for floor in range(1, num_floors):
        z_pos = (floor * floor_height) + (floor_height / 2)
        
        # Add 1 to 2 windows per floor
        num_windows = random.randint(1, 2)
        for w in range(num_windows):
            y_offset = random.uniform(-depth/3, depth/3)
            
            bpy.ops.mesh.primitive_cube_add(size=1, location=(x + (width/2), y + y_offset, z_pos))
            window = bpy.context.active_object
            window.scale = (0.15, 1.0, 1.5)
            window.name = f"Window_{floor}_{w}"
            
            # Dark Window Material
            mat_win = bpy.data.materials.new(name="WindowGlass")
            mat_win.use_nodes = True
            mat_win.node_tree.nodes["Principled BSDF"].inputs[0].default_value = (0.05, 0.05, 0.05, 1) # Dark interior
            window.data.materials.append(mat_win)
            
            window.parent = building
            
    # 5. Add Parabola (Satellite Dish) on the roof
    if random.random() > 0.3: # 70% chance of having a satellite dish
        dish_z = building_height + 0.5
        dish_x = x + random.uniform(-width/3, width/3)
        dish_y = y + random.uniform(-depth/3, depth/3)
        
        # Base pole
        bpy.ops.mesh.primitive_cylinder_add(radius=0.05, depth=1.0, location=(dish_x, dish_y, dish_z))
        pole = bpy.context.active_object
        
        # Dish
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=0.6, location=(dish_x, dish_y, dish_z + 0.4))
        dish = bpy.context.active_object
        # Flatten dish
        dish.scale[0] = 0.2 
        
        # Randomize dish rotation (pointing towards a satellite)
        dish.rotation_euler = (math.radians(random.uniform(20, 60)), 0, math.radians(random.uniform(0, 360)))
        
        # Dish Material
        mat_metal = bpy.data.materials.new(name="RustyMetal")
        mat_metal.use_nodes = True
        mat_metal.node_tree.nodes["Principled BSDF"].inputs[0].default_value = (0.6, 0.6, 0.6, 1) # Grey
        mat_metal.node_tree.nodes["Principled BSDF"].inputs[6].default_value = 1.0 # Metallic
        dish.data.materials.append(mat_metal)
        pole.data.materials.append(mat_metal)
        
        pole.parent = building
        dish.parent = building

def generate_city_block():
    """
    Generates a block of Tunisian buildings.
    """
    # Clear existing mesh objects
    bpy.ops.object.select_all(action='DESELECT')
    bpy.ops.object.select_by_type(type='MESH')
    bpy.ops.object.delete()
    
    grid_size = 5
    spacing_x = 8.0
    spacing_y = 10.0
    
    for i in range(grid_size):
        for j in range(grid_size):
            # 80% chance to spawn a building on this grid spot to create alleys
            if random.random() > 0.2:
                # Add slight random offset to break perfect grid (organic Medina feel)
                offset_x = random.uniform(-1.0, 1.0)
                offset_y = random.uniform(-1.0, 1.0)
                
                pos_x = (i * spacing_x) + offset_x
                pos_y = (j * spacing_y) + offset_y
                
                create_tunisian_building(pos_x, pos_y)

def setup_lighting_and_camera():
    # Clear existing lights and cameras
    bpy.ops.object.select_by_type(type='LIGHT')
    bpy.ops.object.delete()
    bpy.ops.object.select_by_type(type='CAMERA')
    bpy.ops.object.delete()

    # Add Sun Light
    bpy.ops.object.light_add(type='SUN', radius=1, align='WORLD', location=(20, -20, 30))
    sun = bpy.context.active_object
    sun.data.energy = 5.0
    sun.rotation_euler = (math.radians(45), math.radians(0), math.radians(45))

    # Add Ambient Light (Sky)
    bpy.context.scene.world.node_tree.nodes["Background"].inputs[0].default_value = (0.6, 0.8, 1.0, 1)
    bpy.context.scene.world.node_tree.nodes["Background"].inputs[1].default_value = 1.5

    # Add Isometric Camera
    # Assuming the grid is 5x5 with spacing 8 and 10. Center is approx (20, 25)
    bpy.ops.object.camera_add(location=(50, -20, 40))
    cam = bpy.context.active_object
    cam.rotation_euler = (math.radians(60), 0, math.radians(45))
    cam.data.type = 'ORTHO'
    cam.data.ortho_scale = 45.0
    bpy.context.scene.camera = cam

if __name__ == "__main__":
    generate_city_block()
    setup_lighting_and_camera()
    
    # Export to GLB
    export_path_glb = bpy.path.abspath("//city_block.glb")
    bpy.ops.export_scene.gltf(filepath=export_path_glb, export_format='GLB')
    
    # Setup Render to PNG
    export_path_png = bpy.path.abspath("//city_bg.png")
    bpy.context.scene.render.engine = 'CYCLES'
    bpy.context.scene.render.filepath = export_path_png
    bpy.context.scene.render.resolution_x = 1920
    bpy.context.scene.render.resolution_y = 1080
    # Uncomment the next line to actually render the image when running the script
    # bpy.ops.render.render(write_still=True)
    
    print("Tunisian City Block Generated and Exported to GLB Successfully!")
