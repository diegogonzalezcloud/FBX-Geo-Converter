#include <assimp/Importer.hpp>
#include <assimp/Exporter.hpp>
#include <assimp/postprocess.h>
#include <assimp/scene.h>
#include <emscripten/emscripten.h>
#include <string>

static std::string g_last_error;

static const aiScene* load_fbx(Assimp::Importer& importer, const char* input_path) {
    return importer.ReadFile(
        input_path,
        aiProcess_Triangulate |
        aiProcess_JoinIdenticalVertices |
        aiProcess_GenSmoothNormals |
        aiProcess_ValidateDataStructure |
        aiProcess_SortByPType
    );
}

static int convert_fbx(const char* input_path, const char* output_path, const char* format_id) {
    g_last_error.clear();
    if (!input_path || !output_path || !format_id) {
        g_last_error = "Invalid input/output path or format.";
        return 1;
    }

    Assimp::Importer importer;
    const aiScene* scene = load_fbx(importer, input_path);
    if (!scene) {
        g_last_error = importer.GetErrorString();
        return 2;
    }

    Assimp::Exporter exporter;
    const aiReturn result = exporter.Export(scene, format_id, output_path);
    if (result != AI_SUCCESS) {
        g_last_error = exporter.GetErrorString();
        return 3;
    }
    return 0;
}

extern "C" {

EMSCRIPTEN_KEEPALIVE
int convert_fbx_to_dae(const char* input_path, const char* output_path) {
    return convert_fbx(input_path, output_path, "collada");
}

EMSCRIPTEN_KEEPALIVE
int convert_fbx_to_glb(const char* input_path, const char* output_path) {
    // Assimp exporter id for binary glTF 2.0.
    return convert_fbx(input_path, output_path, "glb2");
}

EMSCRIPTEN_KEEPALIVE
const char* assimp_last_error() {
    return g_last_error.c_str();
}

}
